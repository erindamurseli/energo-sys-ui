import type { APIRoute } from 'astro';
import { serveUploadedPhoto } from '../../../lib/uploaded-photo';

export const GET: APIRoute = ({ params }) => serveUploadedPhoto(params.id, `${params.width}.webp`);
