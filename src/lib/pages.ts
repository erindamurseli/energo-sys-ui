import { env } from 'cloudflare:workers';
import { icons } from '../components/icons';
import { defaultPages, preparedPhotos } from '../data/pages';
import { PHOTO_FIELDS, type Page, type PagePhoto, type PageSlug, type StoredPage } from '../types/page';
import { mediaColumns, toPhoto, type MediaRow } from './media';
import type { Site } from './site';

/**
 * The only place that knows where static page content comes from. Each section is read from
 * the database and checked on its own; one that is missing or damaged shows its original
 * text from `src/data/pages.ts`, so a page never breaks or renders empty.
 */

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** Does `value` have every field that a component reads from `original`? */
function fits(value: unknown, original: unknown, key = ''): boolean {
  if ((PHOTO_FIELDS as readonly string[]).includes(key)) return value === null || typeof value === 'string';
  if (key === 'icon') return typeof value === 'string' && value in icons;
  if (key === 'blocks') return Array.isArray(value) && value.length > 0 && value.every(isTextBlock);
  if (Array.isArray(original)) return Array.isArray(value) && value.length > 0 && value.every((item) => fits(item, original[0]));
  if (isRecord(original)) return isRecord(value) && Object.keys(original).every((name) => fits(value[name], original[name], name));
  return typeof value === typeof original;
}

function isTextBlock(block: unknown): boolean {
  if (!isRecord(block)) return false;
  if (block.type === 'list') return fits(block.items, [{ title: '', text: '' }]);
  if (block.type === 'table') return fits(block.items, [{ label: '', value: '' }]);
  return ['heading', 'subheading', 'paragraph'].includes(block.type as string) && typeof block.text === 'string';
}

interface PageRow {
  title: string;
  hero_media_id: string | null;
  seo_title: string;
  seo_description: string;
}

async function readPage(slug: PageSlug) {
  const [pages, sections, media] = await env.DB.batch([
    env.DB.prepare('SELECT title, hero_media_id, seo_title, seo_description FROM pages WHERE slug = ?').bind(slug),
    env.DB.prepare('SELECT key, content FROM page_sections WHERE page_slug = ?').bind(slug),
    env.DB.prepare(
      `SELECT ${mediaColumns} FROM media WHERE id IN (
         SELECT hero_media_id FROM pages WHERE slug = ?1
         UNION SELECT field.atom FROM page_sections, json_tree(page_sections.content) AS field
         WHERE page_slug = ?1 AND field.key IN (${PHOTO_FIELDS.map((name) => `'${name}'`).join(', ')}))`,
    ).bind(slug),
  ]);
  return {
    row: pages.results[0] as PageRow | undefined,
    sections: new Map((sections.results as { key: string; content: string }[]).map(({ key, content }) => [key, content])),
    media: new Map((media.results as MediaRow[]).map((photo) => [photo.id, photo])),
  };
}

function mergeSections(slug: PageSlug, stored: Map<string, string>) {
  const originals = defaultPages[slug].sections as unknown as Record<string, unknown>;
  return Object.fromEntries(
    Object.entries(originals).map(([key, original]) => {
      const content = stored.get(key);
      const value: unknown = content === undefined ? undefined : JSON.parse(content);
      if (fits(value, original)) return [key, value];
      console.error(`Page "${slug}": section "${key}" is missing or damaged, showing the original text`);
      return [key, original];
    }),
  );
}

export async function getPage<S extends PageSlug>(slug: S, site: Site): Promise<Page<S>> {
  const original: StoredPage = defaultPages[slug];
  const stored = await readPage(slug).catch((error: unknown) => {
    console.error(`Page "${slug}" not read, showing the original text:`, error instanceof Error ? error.message : 'unknown error');
    return { row: undefined, sections: new Map<string, string>(), media: new Map<string, MediaRow>() };
  });

  const findPhoto = (id: string | null): PagePhoto | null => {
    if (!id) return null;
    const row = stored.media.get(id);
    const prepared = preparedPhotos[id];
    if (row) {
      return { id, alt: row.alt, transparent: row.transparent === 1, prepared: prepared?.name, file: toPhoto(row) };
    }
    return prepared ? { id, alt: prepared.alt, transparent: prepared.transparent ?? false, prepared: prepared.name } : null;
  };

  const facts: Record<string, string | null> = {
    emaili: site.email,
    telefoni: site.phone,
    adresa: site.address,
    orari: site.hours,
    emergjenca: site.emergency,
  };
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in facts ? (facts[name] ?? '') : whole));
  /** Does a text of this list item need a fact that has no value? Such an item is left out. */
  const lacksFact = (item: Json) =>
    (isRecord(item) ? Object.values(item) : [item]).some(
      (text) => typeof text === 'string' && [...text.matchAll(/\{(\w+)\}/g)].some(([, name]) => facts[name] === null),
    );

  const prepare = (value: Json, key = ''): unknown => {
    if ((PHOTO_FIELDS as readonly string[]).includes(key)) return findPhoto(value as string | null);
    if (typeof value === 'string') return fill(value);
    if (Array.isArray(value)) return value.filter((item) => !lacksFact(item)).map((item) => prepare(item));
    if (isRecord(value)) return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, prepare(item as Json, name)]));
    return value;
  };

  const { row } = stored;
  return {
    path: original.path,
    title: row?.title ?? original.title,
    hero: findPhoto(row ? row.hero_media_id : original.heroId),
    seoTitle: row?.seo_title ?? original.seoTitle,
    seoDescription: row?.seo_description ?? original.seoDescription,
    sections: prepare(mergeSections(slug, stored.sections) as Json),
  } as Page<S>;
}
