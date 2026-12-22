import { defineMiddleware } from 'astro:middleware';
import { loadSite } from './lib/site';

export const onRequest = defineMiddleware(async ({ url, locals }, next) => {
  const isPage = !url.pathname.startsWith('/media/');
  // Every page shows the menu and the contact details, so they are loaded here once.
  if (isPage) Object.assign(locals, await loadSite());

  const response = await next();
  // `public/_headers` covers only static files, so pages get the same headers here.
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  if (isPage) response.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  // The preview address holds example content, so keep it out of search engines.
  if (url.hostname.endsWith('.workers.dev')) response.headers.set('X-Robots-Tag', 'noindex');
  return response;
});
