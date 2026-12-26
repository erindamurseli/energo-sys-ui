import type { APIRoute } from 'astro';
import { getAllPosts, getCategories } from '../lib/blog';
import { getPage } from '../lib/pages';
import { getAllProjects } from '../lib/projects';
import { getTopics } from '../lib/site';

/** Every page search engines may list. Drafts never reach it, because the lib functions leave them out. */
export const GET: APIRoute = async ({ locals, site }) => {
  const [projects, posts, privacy] = await Promise.all([
    getAllProjects(),
    getAllPosts(),
    getPage('privatesia', locals.site),
  ]);
  // `lastmod` only where the panel records the change of that very page; Google ignores dates it cannot trust.
  const pages: { path: string; updatedAt?: string }[] = [
    ...['/', '/rreth-nesh/', '/sherbimet/', '/projektet/', '/blog/', '/kontakti/'].map((path) => ({ path })),
    // The privacy page is `noindex` while it is a draft.
    ...(privacy.sections.content.notice === '' ? [{ path: '/privatesia/' }] : []),
    ...locals.services.map(({ path, updatedAt }) => ({ path, updatedAt })),
    ...getTopics(locals.services).map(({ path }) => ({ path })),
    ...projects.map(({ slug, updatedAt }) => ({ path: `/projektet/${slug}/`, updatedAt })),
    ...getCategories(posts).map(({ slug }) => ({ path: `/blog/kategoria/${slug}/` })),
    ...posts.map(({ slug, updatedAt }) => ({ path: `/blog/${slug}/`, updatedAt })),
  ];
  const urls = pages
    .map(({ path, updatedAt }) => `<url><loc>${new URL(path, site).href}</loc>${updatedAt ? `<lastmod>${updatedAt}</lastmod>` : ''}</url>`)
    .join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
