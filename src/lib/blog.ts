import { posts } from '../data/blog';
import type { BlogCategory, BlogPost } from '../types/blog';

/**
 * The only place that knows where articles come from. Pages call these functions and
 * already await them, so moving to an API or database changes this file alone.
 *
 * TO SWITCH TO AN API, replace the body of `loadPosts`, for example:
 *
 *   const response = await fetch(`${import.meta.env.BLOG_API_URL}/posts`);
 *   if (!response.ok) throw new Error(`Blog API answered ${response.status}`);
 *   const rows: ApiPost[] = await response.json();
 *   return rows.map(toPost); // map each row to the `BlogPost` type
 *
 * Keep keys and tokens in `.env` / `.dev.vars`, never here.
 * With the current static output, new articles appear after the next build.
 */
async function loadPosts(): Promise<BlogPost[]> {
  return posts;
}

/** Every article, newest first. The source must return them in that order. */
export async function getAllPosts(): Promise<BlogPost[]> {
  return loadPosts();
}

/** API version: fetch `/posts/${slug}` and return `undefined` on a 404. */
export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return (await loadPosts()).find((post) => post.slug === slug);
}

/** `category` is the category slug. API version: fetch `/posts?category=…`. */
export async function getPostsByCategory(category: string): Promise<BlogPost[]> {
  return (await loadPosts()).filter((post) => post.category.slug === category);
}

/** Categories that have articles, with their counts. API version: fetch `/categories`. */
export async function getCategories(): Promise<(BlogCategory & { count: number })[]> {
  const found = new Map<string, BlogCategory & { count: number }>();
  for (const { category } of await loadPosts()) {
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

/** For example `15 janar 2027`. */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('sq', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
