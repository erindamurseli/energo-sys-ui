import { defineMiddleware } from 'astro:middleware';
import { loadSite } from './lib/site';

export const onRequest = defineMiddleware(async ({ url, locals, request }, next) => {
  if (url.hostname === 'www.energo-sys.com') {
    return Response.redirect(`https://energo-sys.com${url.pathname}${url.search}`, 301);
  }

  const isPage = !/^\/media\/[^/]+\/(\d+\.webp|og\.jpg)$/.test(url.pathname);
  // Every page shows the menu and the contact details, so they are loaded here once.
  if (isPage) Object.assign(locals, await loadSite());

  const response = await next();
  // `public/_headers` covers only static files, so pages get the same headers here.
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  // An answer to a submitted form repeats what the visitor typed, so it is never stored.
  if (isPage) response.headers.set('Cache-Control', request.method === 'POST' ? 'no-store' : 'public, max-age=0, must-revalidate');
  // The preview address is a copy of the site, so it always stays out.
  if (url.hostname.endsWith('.workers.dev')) response.headers.set('X-Robots-Tag', 'noindex');
  return response;
});
