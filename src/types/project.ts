import type { PagePhoto } from './page';
import type { Photo } from './photo';

/**
 * One project, as the pages need it. Database rows are mapped to this shape in
 * `src/lib/projects.ts`; no page or component reads any other source.
 * `null` means not confirmed and renders as "Për t’u konfirmuar".
 */
export interface Project {
  /** URL part: /projektet/<slug>/. Lowercase, no diacritics, never changed after launch. */
  slug: string;
  title: string;
  category: string;
  /** Slug from the services list; preselects the quote form. */
  serviceSlug: string;
  /** One or two sentences, 120–155 characters. Also the meta description. */
  summary: string;
  /** `true` = describes a type of work, not a finished client project. Shows a notice. */
  isExample: boolean;
  client: string | null;
  location: string | null;
  year: string | null;
  cover: Photo;
  /** The same photo, as the banner of the page. */
  banner: PagePhoto;
  overview: string[];
  challenge: { text: string[]; photo: Photo | null };
  solution: { text: string[]; points: string[]; photo: Photo | null };
  steps: { title: string; text: string }[];
  specs: { label: string; value: string | null }[];
  gallery: Photo[];
  /** Overrides for search engines; `null` uses the title and the text above. */
  seoTitle: string | null;
  seoDescription: string | null;
  /** Last change in the panel, ISO date and time. For the sitemap. */
  updatedAt: string;
}
