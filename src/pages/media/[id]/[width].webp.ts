import type { APIRoute } from 'astro';
import { serveMedia } from '../../../lib/serve-media';

export const GET: APIRoute = ({ params, request }) => serveMedia(request, `${params.id}/${params.width}.webp`);
