import type { APIRoute } from 'astro';
import { getTopics } from '../../lib/site';

/** The addresses of the service pages until December 2026. Search engines and the texts in the panel still know them. */
export const GET: APIRoute = ({ params, locals: { services }, url, redirect, rewrite }) => {
  const page = services.find(({ slug, path }) => slug === params.slug || path === `/${params.slug}/`) ?? getTopics(services).find(({ slug }) => slug === params.slug);
  return page ? redirect(`${page.path}${url.search}`, 301) : rewrite('/404/');
};
