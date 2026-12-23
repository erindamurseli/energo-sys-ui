import type { APIRoute } from 'astro';

/** The previous website's sitemap, still registered in Search Console. A `redirects` entry cannot do this: it adds a final slash. */
export const GET: APIRoute = ({ redirect }) => redirect('/sitemap.xml', 301);
