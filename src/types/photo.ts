/** A photo from the media library, resized when it was uploaded. */
export interface Photo {
  src: string;
  srcset: string;
  width: number;
  height: number;
  alt: string;
  /** Stock photo: shows the "Foto ilustruese" label. */
  illustrative: boolean;
  /** 1200 × 630 copy for link previews. */
  shareImage: string;
}
