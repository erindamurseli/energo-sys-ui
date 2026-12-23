import type { ImageMetadata } from 'astro';
import type { Photo } from '../../src/types/photo';

/** A photo before the import: still a file in `src/assets/photos/`. */
export interface MockPhoto {
  src: ImageMetadata;
  alt: string;
  illustrative: boolean;
}

/** The site's type, with files in place of library photos and without the optional SEO texts, the banner (a second view of the cover) and the database's own dates. */
export type Mock<T> = T extends Photo
  ? MockPhoto
  : T extends (infer Item)[]
    ? Mock<Item>[]
    : T extends object
      ? { [Key in Exclude<keyof T, 'seoTitle' | 'seoDescription' | 'updatedAt' | 'banner'>]: Mock<T[Key]> }
      : T;
