import type { IconName } from '../components/icons';
import type { StaticImageName } from '../data/static-images';
import type { Photo } from './photo';

/** What the admin panel stores for each static page. Photos are media ids. */
export interface Action {
  label: string;
  href: string;
}
export interface Heading {
  tagline: string;
  title: string;
}
interface Slide {
  kicker: string;
  title: string;
  underlined: string;
  text: string;
  /** A cut-out stands in front of the stripes; an ordinary photo fills the right side. */
  photo: string | null;
  /** Faint photo behind a cut-out. */
  backdrop: string | null;
}
interface About extends Heading {
  paragraphs: string[];
  badge: string;
  photo: string;
  photoSmall: string;
  action: Action;
}
interface Process {
  steps: { title: string; text: string }[];
  places: { icon: IconName; label: string }[];
}
interface Why extends Heading {
  paragraphs: string[];
  photo: string;
  primary: Action;
  secondary: Action;
}
/** Labels only: the numbers are company facts from the settings. */
interface Stats {
  services: string;
  years: string;
  projects: string;
  clients: string;
}
interface Faq extends Heading {
  text: string;
  action: Action;
  items: { question: string; answer: string }[];
}
interface Cta extends Heading {
  text: string;
  photo: string;
  action: Action;
}
type HeadingAction = Heading & { action: Action };
/** Real reviews only. A card without a name or a quote is not shown. */
interface Reviews extends HeadingAction {
  items: { name: string; service: string; rating: number; quote: string }[];
}

export type TextBlock =
  | { type: 'heading' | 'subheading' | 'paragraph'; text: string }
  | { type: 'list'; items: { title: string; text: string }[] }
  | { type: 'table'; items: { label: string; value: string }[] };

export interface PageSections {
  home: {
    hero: { slides: Slide[]; primary: Action; secondary: Action };
    features: { items: { icon: IconName; title: string; text: string }[] };
    about: About;
    services: Heading;
    process: Process;
    why: Why;
    stats: Stats;
    projects: HeadingAction;
    team: Heading & { members: { name: string; role: string; photo: string | null }[] };
    offers: Heading;
    reviews: Reviews;
    faq: Faq;
    blog: HeadingAction;
    cta: Cta;
  };
  'rreth-nesh': { about: About; process: Process; why: Why; stats: Stats; offers: Heading; faq: Faq; cta: Cta };
  /** The site leaves out an empty `intro`. */
  sherbimet: { services: Heading; intro: { text: string }; faq: Faq; cta: Cta };
  projektet: { gallery: HeadingAction; cta: Cta };
  blog: { listing: { title: string }; cta: Cta };
  kontakti: {
    cards: { phone: string; email: string; address: string };
    form: { title: string; photo: string; button: string; note: string; sentTitle: string; sentText: string };
  };
  privatesia: { content: { notice: string; lead: string; blocks: TextBlock[] } };
}
export type PageSlug = keyof PageSections;

export interface StoredPage<S extends PageSlug = PageSlug> {
  path: string;
  title: string;
  /** Banner photo. `null` on the home page, whose photos belong to the slides. */
  heroId: string | null;
  sections: PageSections[S];
  seoTitle: string;
  seoDescription: string;
}

export interface PagePhoto {
  id: string;
  alt: string;
  transparent: boolean;
  /** Copies prepared with the design: used when they exist, and when the database does not answer. */
  prepared?: StaticImageName;
  file?: Photo;
}

/** Fields that hold a media id. */
export const PHOTO_FIELDS = ['photo', 'photoSmall', 'backdrop'] as const;
type PhotoField = (typeof PHOTO_FIELDS)[number];

/** The same content with its photos looked up. */
export type Ready<T> = T extends string | null
  ? T
  : T extends (infer Item)[]
    ? Ready<Item>[]
    : { [Key in keyof T]: Key extends PhotoField ? PagePhoto | null : Ready<T[Key]> };

export interface Page<S extends PageSlug> extends Omit<StoredPage<S>, 'sections' | 'heroId'> {
  hero: PagePhoto | null;
  sections: Ready<PageSections[S]>;
}
export type Section<Key extends string> = Ready<
  { [S in PageSlug]: Key extends keyof PageSections[S] ? PageSections[S][Key] : never }[PageSlug]
>;
