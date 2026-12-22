import { env } from 'cloudflare:workers';

/**
 * A photo uploaded in the panel. Files in public/media are answered before this runs.
 * An id is never used for another photo, so browsers may keep the file for good.
 */
export async function serveUploadedPhoto(id: string | undefined, name: string): Promise<Response> {
  const file = await env.DB.prepare('SELECT mime_type AS type, data FROM media_files WHERE media_id = ? AND name = ?')
    .bind(id ?? '', name)
    .first<{ type: string; data: string }>();
  if (!file) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(Uint8Array.from(atob(file.data), (char) => char.charCodeAt(0)), {
    headers: { 'Content-Type': file.type, 'Cache-Control': 'public, max-age=31536000, immutable' },
  });
}
