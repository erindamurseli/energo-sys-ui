import type { APIRoute } from 'astro';

/** The addresses of the service pages until December 2026. Search engines and the texts in the panel still know them. */
export const GET: APIRoute = ({ params, locals: { services, subservices }, url, redirect, rewrite }) => {
  const page = [...services, ...subservices].find(({ slug, path }) => slug === params.slug || path === `/${params.slug}/`);
  return page ? redirect(`${page.path}${url.search}`, 301) : rewrite('/404/');
};
