import { env } from 'cloudflare:workers';
import type { IconName } from '../components/icons';
import { company, servicePath } from '../data/site';
import { topics, type Topic } from '../data/topics';
import type { PagePhoto } from '../types/page';
import type { Photo } from '../types/photo';
import { mediaColumns, photoFinder, toBanner, toPhoto, type MediaRow } from './media';

/** Company facts. `null` = not confirmed: leave it out of the page and the structured data. */
export type Site = typeof company & {
  email: string;
  phone: string | null;
  address: string | null;
  hours: string | null;
  emergency: string | null;
  yearsExperience: string | null;
  projectsCompleted: string | null;
  clients: string | null;
  /** Only the profiles that have a link. */
  socials: { name: string; icon: IconName; href: string }[];
};

export interface Service {
  slug: string;
  /** Its page, such as `/smart-home/`. */
  path: string;
  title: string;
  /** One short line for the mega menu. */
  menuText: string;
  label: string;
  icon: IconName;
  description: string;
  items: string[];
  /** "Fotoja kryesore" in the panel, which requires one. */
  photo: Photo;
  /** The same photo, as the banner of the service page. */
  banner: PagePhoto;
  /** Last change in the panel, ISO date and time. For the sitemap. */
  updatedAt: string;
}

export interface ServicePage {
  metaTitle: string;
  metaDescription: string;
  overviewTitle: string;
  lead: string;
  overview: string[];
  /** When a client typically needs this service. */
  signs: string[];
  scopeTitle: string;
  scope: { title: string; text: string }[];
  highlights: { icon: IconName; title: string; text: string; photo: Photo | null }[];
  steps: { title: string; text: string }[];
  propertiesTitle: string;
  properties: { icon: IconName; title: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

type ServiceRow = MediaRow & {
  slug: string;
  title: string;
  menu_text: string;
  label: string;
  icon: IconName;
  description: string;
  items: string;
  updated_at: string;
};

/** What every page needs. Called once per request, by the middleware. */
export async function loadSite(): Promise<{ site: Site; services: Service[] }> {
  const [settings, services] = await env.DB.batch([
    env.DB.prepare('SELECT key, value FROM settings'),
    env.DB.prepare(
      `SELECT slug, title, menu_text, label, icon, description, items, services.updated_at, ${mediaColumns}
       FROM services JOIN media ON media.id = services.photo_media_id ORDER BY services.sort_order`,
    ),
  ]);
  const facts = new Map((settings.results as { key: string; value: string | null }[]).map(({ key, value }) => [key, value]));
  const fact = (key: string) => facts.get(key) ?? null;
  const required = (key: string) => {
    const value = fact(key);
    if (!value) throw new Error(`Setting "${key}" is missing`);
    return value;
  };
  const profiles = [
    { name: 'Facebook', icon: 'facebook', href: fact('facebook') },
    { name: 'Instagram', icon: 'instagram', href: fact('instagram') },
    { name: 'LinkedIn', icon: 'linkedin', href: fact('linkedin') },
  ] as const;

  return {
    site: {
      ...company,
      email: required('email'),
      phone: fact('phone'),
      address: fact('address'),
      hours: fact('hours'),
      emergency: fact('emergency'),
      yearsExperience: fact('years_experience'),
      projectsCompleted: fact('projects_completed'),
      clients: fact('clients'),
      socials: profiles.flatMap(({ href, ...profile }) => (href ? [{ ...profile, href }] : [])),
    },
    services: (services.results as ServiceRow[]).map((row) => ({
      slug: row.slug,
      path: servicePath(row.slug),
      title: row.title,
      menuText: row.menu_text,
      label: row.label,
      icon: row.icon,
      description: row.description,
      items: JSON.parse(row.items),
      photo: toPhoto(row),
      banner: toBanner(row),
      updatedAt: row.updated_at,
    })),
  };
}

/** The pages of `src/data/topics.ts` whose service still exists. */
export const getTopics = (services: Service[]) =>
  topics.filter(({ parent }) => services.some(({ slug }) => slug === parent)).map((topic) => ({ ...topic, path: `/${topic.slug}/` }));

/** Photos come from the media library; one that was deleted there is `null`. */
export async function getTopicPage({ photo, page }: Topic) {
  const ids = [photo, ...page.highlights.map((item) => item.photo)];
  const { results } = await env.DB.prepare(`SELECT ${mediaColumns} FROM media WHERE id IN (${ids.map(() => '?').join(', ')})`)
    .bind(...ids)
    .all<MediaRow>();
  const findPhoto = photoFinder(results);
  const main = results.find(({ id }) => id === photo);
  return {
    page: { ...page, highlights: page.highlights.map((item) => ({ ...item, photo: findPhoto(item.photo) })) } satisfies ServicePage,
    photo: main ? toPhoto(main) : null,
    banner: main ? toBanner(main) : null,
  };
}

export async function getServicePage(slug: string): Promise<ServicePage | undefined> {
  const [services, media] = await env.DB.batch([
    env.DB.prepare('SELECT page, seo_title, seo_description FROM services WHERE slug = ?').bind(slug),
    env.DB.prepare(
      `SELECT ${mediaColumns} FROM media WHERE id IN
         (SELECT atom FROM services, json_tree(services.page, '$.highlights') WHERE slug = ? AND atom IS NOT NULL)`,
    ).bind(slug),
  ]);
  const row = services.results[0] as { page: string; seo_title: string; seo_description: string } | undefined;
  if (!row) return undefined;
  const findPhoto = photoFinder(media.results as MediaRow[]);
  const page = JSON.parse(row.page);
  return {
    ...page,
    metaTitle: row.seo_title,
    metaDescription: row.seo_description,
    highlights: page.highlights.map((item: { photo: string }) => ({ ...item, photo: findPhoto(item.photo) })),
  };
}
