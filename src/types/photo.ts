import type { ImageMetadata } from 'astro';

export interface Photo {
  /** Imported local file, or a full URL once photos come from an API or storage bucket. */
  src: ImageMetadata | string;
  alt: string;
  /** Stock photo: shows the "Foto ilustruese" label. */
  illustrative: boolean;
}
