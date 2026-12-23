import { env } from 'cloudflare:workers';
import type { ArticleBlock, BlogCategory, BlogPost } from '../types/blog';
import { isPhoto, mediaColumns, photoFinder, toBanner, type MediaRow } from './media';

/**
 * The only place that knows where articles come from: the D1 database that the admin panel
 * edits. Drafts and trashed articles never leave this file.
 */
const published = "posts.status = 'published' AND posts.deleted_at IS NULL";

interface PostRow {
  slug: string;
  title: string;
  category_slug: string;
  category_name: string;
  category_description: string;
  service_slug: string;
  summary: string;
  description: string;
  is_example: number;
  published_on: string | null;
  author: string | null;
  cover_media_id: string;
  body: string;
  seo_title: string | null;
  seo_description: string | null;
  updated_at: string;
}

type StoredBlock = Exclude<ArticleBlock, { type: 'photos' }> | { type: 'photos'; photos: string[] };

/** Every published article, newest first; articles without a date come last. */
export async function getAllPosts(): Promise<BlogPost[]> {
  const [posts, media] = await env.DB.batch([
    env.DB.prepare(
      `SELECT posts.*, categories.slug AS category_slug, categories.name AS category_name,
              categories.description AS category_description
       FROM posts JOIN categories ON categories.id = posts.category_id
       WHERE ${published} ORDER BY posts.published_on DESC, posts.sort_order, posts.id`,
    ),
    env.DB.prepare(
      `SELECT ${mediaColumns} FROM media WHERE id IN (
         SELECT cover_media_id FROM posts WHERE ${published}
         UNION SELECT photo.value FROM posts, json_each(posts.body) AS block, json_each(block.value, '$.photos') AS photo
         WHERE ${published})`,
    ),
  ]);
  const rows = media.results as MediaRow[];
  const findPhoto = photoFinder(rows);
  return (posts.results as unknown as PostRow[]).map((row) => ({
    slug: row.slug,
    title: row.title,
    category: { slug: row.category_slug, name: row.category_name, description: row.category_description },
    serviceSlug: row.service_slug,
    summary: row.summary,
    description: row.description,
    isExample: row.is_example === 1,
    date: row.published_on,
    author: row.author,
    cover: findPhoto(row.cover_media_id)!, // guaranteed by a foreign key
    banner: toBanner(rows.find(({ id }) => id === row.cover_media_id)!),
    body: (JSON.parse(row.body) as StoredBlock[]).map((block) =>
      block.type === 'photos' ? { type: 'photos', photos: block.photos.map(findPhoto).filter(isPhoto) } : block,
    ),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    updatedAt: row.updated_at,
  }));
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (await getAllPosts()).find((post) => post.slug === slug);
}

/** `category` is the category slug. */
export async function getPostsByCategory(category: string): Promise<BlogPost[]> {
  return (await getAllPosts()).filter((post) => post.category.slug === category);
}

/** The categories of these articles, with their counts. */
export function getCategories(posts: BlogPost[]): (BlogCategory & { count: number })[] {
  const found = new Map<string, BlogCategory & { count: number }>();
  for (const { category } of posts) {
    found.set(category.slug, { ...category, count: (found.get(category.slug)?.count ?? 0) + 1 });
  }
  return [...found.values()];
}

/** Minutes to read the body at 200 words per minute. */
export function getReadingMinutes(post: BlogPost): number {
  const text = post.body.map((block) => {
    if (block.type === 'photos') return '';
    return block.type === 'list' ? block.items.join(' ') : block.text;
  });
  return Math.max(1, Math.round(text.join(' ').split(/\s+/).length / 200));
}

const months = [
  'janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor',
  'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor',
];

/** `2027-01-15` as `15 janar 2027`. Written out because Workers have no Albanian locale. */
export function formatDate(date: string): string {
  const [year, month, day] = date.split('-').map(Number);
  return `${day} ${months[month - 1]} ${year}`;
}
