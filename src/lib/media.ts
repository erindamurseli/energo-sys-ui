import type { PagePhoto } from '../types/page';
import type { Photo } from '../types/photo';

export interface MediaRow {
  id: string;
  width: number;
  height: number;
  widths: string;
  alt: string;
  transparent: number;
}

export const mediaColumns = 'media.id, media.width, media.height, media.widths, media.alt, media.transparent';

/** Large enough for the widest slot on the site; the 2000 px copy is kept for later use. */
const MAX_WIDTH = 1400;

export function toPhoto(row: MediaRow): Photo {
  // A static file from public/media, or a photo from the panel (src/pages/media).
  const url = (file: string) => `/media/${row.id}/${file}`;
  const widths: number[] = JSON.parse(row.widths);
  const offered = widths.filter((width) => width <= MAX_WIDTH || width === widths[0]);
  return {
    src: url(`${offered.at(-1)}.webp`),
    srcset: offered.map((width) => `${url(`${width}.webp`)} ${width}w`).join(', '),
    width: row.width,
    height: row.height,
    alt: row.alt,
    shareImage: url('og.jpg'),
  };
}

/** "Fotoja kryesore" of a service, project or article, as the banner of its page. */
export const toBanner = (row: MediaRow): PagePhoto => ({
  id: row.id,
  alt: row.alt,
  transparent: row.transparent === 1,
  file: toPhoto(row),
});

/** Content stores photos as media ids; this turns an id into the photo. */
export function photoFinder(rows: MediaRow[]) {
  const photos = new Map(rows.map((row) => [row.id, toPhoto(row)]));
  return (id: string | null): Photo | null => (id ? (photos.get(id) ?? null) : null);
}

export const isPhoto = (photo: Photo | null): photo is Photo => photo !== null;
