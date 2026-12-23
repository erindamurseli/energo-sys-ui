import type { PagePhoto } from './page';
import type { Photo } from './photo';

export interface BlogCategory {
  /** URL part: /blog/kategoria/<slug>/. */
  slug: string;
  name: string;
  /** One sentence, 110–155 characters. Meta description of the category page. */
  description: string;
}

/** The article body, in order. `ArticleBody.astro` renders each type. */
export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'tip'; text: string }
  | { type: 'photos'; photos: Photo[] };

/**
 * One article, as the pages need it. Database rows are mapped to this shape in
 * `src/lib/blog.ts`; no page or component reads any other source.
 * `null` means not confirmed and renders as "Për t’u konfirmuar".
 */
export interface BlogPost {
  /** URL part: /blog/<slug>/. Lowercase, no diacritics, never changed after launch. */
  slug: string;
  title: string;
  category: BlogCategory;
  /** Slug from the services list; preselects the quote form. */
  serviceSlug: string;
  /** One line for the card. */
  summary: string;
  /** One or two sentences, 120–155 characters. Meta description and opening line. */
  description: string;
  /** `true` = example text the company has not approved. Shows a notice in Albanian. */
  isExample: boolean;
  /** ISO date, for example `2027-01-15`. */
  date: string | null;
  author: string | null;
  cover: Photo;
  /** The same photo, as the banner of the page. */
  banner: PagePhoto;
  body: ArticleBlock[];
  /** Overrides for search engines; `null` uses the title and the text above. */
  seoTitle: string | null;
  seoDescription: string | null;
  /** Last change in the panel, ISO date and time. For the sitemap. */
  updatedAt: string;
}
