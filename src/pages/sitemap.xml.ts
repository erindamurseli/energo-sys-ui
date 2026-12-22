import type { APIRoute } from 'astro';
import { getAllPosts, getCategories } from '../lib/blog';
import { getPage } from '../lib/pages';
import { getAllProjects } from '../lib/projects';

/** Every page search engines may list. Drafts never reach it, because the lib functions leave them out. */
export const GET: APIRoute = async ({ locals, site }) => {
  const [projects, posts, privacy] = await Promise.all([
    getAllProjects(),
    getAllPosts(),
    getPage('privatesia', locals.site),
  ]);
  const paths = [
    ...['/', '/rreth-nesh/', '/sherbimet/', '/projektet/', '/blog/', '/kontakti/'],
    // The privacy page is `noindex` while it is a draft.
    ...(privacy.sections.content.notice === '' ? ['/privatesia/'] : []),
    ...locals.services.map(({ slug }) => `/sherbimet/${slug}/`),
    ...projects.map(({ slug }) => `/projektet/${slug}/`),
    ...getCategories(posts).map(({ slug }) => `/blog/kategoria/${slug}/`),
    ...posts.map(({ slug }) => `/blog/${slug}/`),
  ];
  const urls = paths.map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
