import { env } from 'cloudflare:workers';

/** Photo addresses are never reused, so browsers may keep the files for good. */
export async function serveMedia(request: Request, key: string): Promise<Response> {
  const object = await env.MEDIA.get(key, { onlyIf: request.headers });
  if (!object) return new Response('Not found', { status: 404 });
  const headers = { ETag: object.httpEtag, 'Cache-Control': 'public, max-age=31536000, immutable' };
  // Without a body, the browser's own copy is still current.
  if (!('body' in object)) return new Response(null, { status: 304, headers });
  return new Response(object.body, {
    headers: { ...headers, 'Content-Type': object.httpMetadata?.contentType ?? 'application/octet-stream' },
  });
}
