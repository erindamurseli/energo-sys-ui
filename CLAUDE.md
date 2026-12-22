# Energo Sys: website UI

Public website for Energo Sys, an electrical engineering company in Kosovo. All visitor-facing copy is in Albanian (`lang="sq"`).

**Current scope is UI/UX only.** `/admin`, a backend, a database and authentication are deferred until the client approves the UI/UX. Do not scaffold or stub them.

## Stack

- Astro 7, static output, TypeScript strict
- Plain CSS with custom properties; no Tailwind or UI framework
- Titillium Web (headings) and Archivo (body) through Astro's Fonts API (downloaded at build, self-hosted)
- Links between pages end with a slash (`trailingSlash: 'always'`)
- Later hosting: Cloudflare Workers, Worker name `energo-sys`

## Commands

- `npm run dev`: local server
- `npm run check`: Astro and TypeScript diagnostics
- `npm run build`: production build to `dist/`
- `npm run preview`: serve the build
- `npm run deploy`: check, build and deploy to the Worker `energo-sys` (only when asked)

## Structure

- `src/pages/`: routes
- `src/layouts/BaseLayout.astro`: document shell, SEO and OpenGraph tags, `header` / `footer` / `head` slots
- `src/components/`: reusable components and shared page sections (`*Section.astro`, `ProjectGrid`, `ServiceGrid`); icons live in `icons.ts` and render through `Icon.astro`
- `src/data/site.ts`: company facts and the service list; never hardcode these in pages
- `src/types/project.ts`: the `Project` type every project page and card uses
- `src/lib/projects.ts`: the only source of projects (`getAllProjects`, `getProjectBySlug`, `getProjectsByCategory`). Pages never import `src/data/projects.ts`, which is mock data
- `src/types/blog.ts` and `src/lib/blog.ts`: the same boundary for articles (`getAllPosts`, `getPostBySlug`, `getPostsByCategory`, `getCategories`). `src/data/blog.ts` is mock data
- `src/data/stock-photos.ts`: labelled stock photos used by the mock data
- `src/data/service-pages.ts`: long copy, SEO titles and FAQs for each service, keyed by slug; `src/pages/sherbimet/[slug].astro` renders them
- `src/styles/tokens.css`: design tokens
- `src/styles/global.css`: reset and shared utilities
- `src/assets/brand/`: logos
- `wrangler.jsonc`, `public/_headers`: Cloudflare static hosting; `workers.dev` addresses are `noindex` while the content has examples

## Design tokens

The colour balance follows Erepair, measured in the browser at the user's request: charcoal, white and a pale tint carry the page, soft yellow warms it, and the logo blue is a restrained accent (replacing their green).

- Charcoal `#171717` = `--ink-950`; tint `#f4f9fc` = `--tint`; body text `#636c72` = `--gray-600`; navy `#12283c` = `--navy` for wide bands (category strip, contact banner); yellow `#fedb5c` = `--yellow` for small accents only (buttons, badges, hero stripe), never bands
- Logo blue `#079af9` = `--blue-500` for thin lines and icons on charcoal; `#0a6fb7` = `--blue-600` for text, icons and white labels on light
- Components use role tokens (`--surface`, `--text`, `--accent`…), not raw palette values
- Add `.on-dark` to dark sections; it remaps the roles
- Motion: add `data-reveal` (`left`, `right` or empty) and an optional `--delay` for scroll reveals; the observer is in `BaseLayout.astro`. Animate only transform, translate and opacity, respect reduced motion, and never hide content from touch, keyboard or no-JS visitors
- `--accent` is for nav and section indicators, small icons, and labels; it lightens automatically inside `.on-dark`. No blue cards or section backgrounds
- `.btn-primary` is yellow with charcoal text; `.btn-accent` is blue with white text, for the header and one mid-page button. Keep every text pair at WCAG AA (4.5:1)
- `logo-light.png` on dark, `logo-dark.png` on light. Both are small bitmaps (about 240 px wide), so show them at 120 px wide or less until a vector file arrives

## Layout reference

Erepair (ThemeForest) sets the layout of every page: match its section order, spacing, card shapes, type scale and motion. Write our own code; never use its code, images, icons or text.

- Measurements: 1290 px content, 20 px card radius, 12 px button radius, 60 px buttons, about 120 px between sections
- Hero (`HeroSlider.astro`): 793 px tall at 1521 px wide, 90/110 px title, stripes at 52°, fade between three slides every 7 s. `--u` is one design pixel and scales the whole composition. It pauses on hover, focus, hidden tab and reduced motion
- Hero slides use only confirmed services. The figures in `src/assets/cutouts/` were cut from the existing stock photos, so keep their "Foto ilustruese" label
- Inner pages open with `PageHeader.astro` (454 px, breadcrumbs, cut-out photo)
- Header (`Header.astro`): no "Ballina" item, the logo links home. "Shërbimet" is a button that opens the mega menu (hover, click, arrow keys, Escape); on mobile it is an accordion in the drawer. Both lists come from `services`
- The mega menu is a ruled sheet the full width of the viewport, 70/30, in the client's own colours (set on `.mega`): index numbers, navy titles, a hairline that turns navy on hover, and a pale utility rail. No icons, cards, gradients or glow
- Service pages follow Erepair's service detail page: 850 px content beside a 410 px sidebar with the service list and a quote box. Quote links carry `?sherbimi=<slug>` to preselect the form
- Project pages follow Erepair's project detail page: 850 px content beside a 410 px sidebar (information, quote box). Quote links also carry `projekti` and `kategoria`, which prefill the message
- Section titles use `SplitTitle.astro`, which reveals them word by word
- Left out because we have no real content: testimonials, client logos, contact map
- Team (`TeamSection.astro`, home page): names and titles come from energo-sys.com. Portraits are drawn placeholders until real ones arrive; never use stock people here. Its social icons had no links, so they are left out
- Blog posts follow Erepair's blog detail page: 850 px article beside a 410 px sidebar (categories, recent posts, quote box). Filters are real pages, `/blog/kategoria/<slug>/`, so they work without JavaScript
- `PrevNext.astro` and `Photo.astro` are shared by projects and blog
- Adapted: testimonial cards show the work steps, the logo strip shows building types, counters show `TO_CONFIRM`, and the price cards are a service carousel (`ServiceCarousel.astro`) with no prices

## Content rules

- Source copy: https://energo-sys.com/. Rewrite it as natural Albanian SEO copy; skip its lorem ipsum
- Never invent facts, clients, projects, reviews, prices, certifications or statistics
- Unknown facts are `null` in `site.ts`, render as `TO_CONFIRM`, and stay out of structured data
- To confirm: phone, address, hours, prices, project details, photo rights, and the old site's claims (1,200+ objects, 24/7 line, 100% safety)
- Photos in `src/assets/photos/` come from the old site and look like stock. Never present them as real projects; keep `illustrative: true` so the label shows
- Mock projects have `isExample: true`, which shows a notice that they are types of work. Set it to `false` only for a confirmed project. Mock articles work the same way; keep every notice in Albanian
- Service pages give general technical guidance only. Prices read "Sipas projektit"; deadlines and warranty read `TO_CONFIRM`
- Each page needs a unique title, description, one `h1`, canonical and OpenGraph; add JSON-LD only for confirmed facts

## Core services

1. Projektime & Matje elektrike
2. Instalime elektrike Civile & Industriale
3. Smart Home
4. Sisteme të sigurisë

## Phases

- [x] **Task 1:** this file, Astro base, tokens
- [ ] **1A (built, awaiting approval):** home page
- [ ] **1B (built, awaiting approval):** `/rreth-nesh/`, `/sherbimet/`, `/sherbimet/<slug>/`, `/projektet/`, `/projektet/<slug>/`, `/blog/`, `/blog/<slug>/`, `/kontakti/`. The contact form has no backend: it opens a prepared email
- [ ] **Gate:** user approval, then commit to GitHub when asked
- [ ] **2 (separate, after UI/UX approval):** admin panel

Finish one phase and get approval before starting the next.

## Working rules

- Before calling work done: `npm run check`, `npm run build`, and a look at desktop and mobile widths
- Accessibility: WCAG AA contrast, keyboard access, visible focus, reduced motion
- No secrets in the repo. Keep them in `.env` / `.dev.vars` (ignored) and review the staged diff before each commit
- Commit, push or deploy only when asked.
- Deploy only to the Worker `energo-sys`. Never touch `fustana-me-qera`, `fustanameqera.com` or any other project
