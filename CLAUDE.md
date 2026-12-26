# Energo Sys: website UI

Public website for Energo Sys, an electrical engineering company in Kosovo. All visitor-facing copy is in Albanian (`lang="sq"`).

**Current phase:** database and admin panel, see Phases. The panel is its own project, `../energo-sys-admin`; never build `/admin` here.

## Stack

- Astro 7, rendered on request by the Cloudflare adapter; TypeScript strict
- Plain CSS with custom properties; no Tailwind or UI framework
- Titillium Web (headings) and Archivo (body) through Astro's Fonts API (downloaded at build, self-hosted)
- Links between pages end with a slash (`trailingSlash: 'always'`)
- Hosting: Cloudflare Workers, Worker `energo-sys`, live at energo-sys.com since 22 December 2026 (`www` redirects to it); the panel is at admin.energo-sys.com. Both also answer at their `workers.dev` addresses. The domain is registered at Hostinger, which also hosts its email: never change the MX, SPF, DKIM or DMARC records. The previous WordPress site is still at Hostinger. To go back to it, detach the two custom domains and add proxied records: A `energo-sys.com` 82.198.230.27 and CNAME `www` to `energo-sys.com`
- Search engines may list energo-sys.com since 22 December 2026; the `workers.dev` copy stays `noindex` (`src/middleware.ts`, `public/_headers`). `src/pages/sitemap.xml.ts` lists the public pages: add new routes there

## Commands

- `npm run dev`: local server
- `npm run check`: Astro and TypeScript diagnostics
- `npm run build`: production build to `.cloudflare/output/`
- `npm run preview`: serve the build
- `npm run db:migrate`, then `npm run db:seed`: create and fill the local database (`db/.wrangler/`, not in Git)
- `npm run db:seed-pages`: after `db:migrate`, adds only the static pages to a local database from before migration 0002
- `npm run db:backup`: copies the online database to `../energo-sys-backup/` and test-restores the copy. The Windows task "Energo Sys backup" runs it every Monday at 12:00. Weekly full copies stay 90 days; monthly copies without customer requests stay 12 months. Accounts are never copied. The restore steps are at the top of `db/backup.mjs`. Never commit a copy
- `npm run images:media`: prepare the media library photos as static files in `public/media/`
- `npm run images`: prepare the design photos listed in `src/data/static-images.ts`
- `npm run deploy`: check, build and deploy to the Worker `energo-sys` (only when asked). It uses the `cf` tool, which has its own login

## Structure

- `src/pages/`: routes
- `src/layouts/BaseLayout.astro`: document shell, SEO and OpenGraph tags, `header` / `footer` / `head` slots
- `src/components/`: reusable components and shared page sections (`*Section.astro`, `ProjectGrid`, `ServiceGrid`); icons live in `icons.ts` and render through `Icon.astro`
- `src/lib/site.ts`: company facts and services from the database. The middleware loads them once per request into `Astro.locals.site` and `Astro.locals.services`; never hardcode them
- `src/data/site.ts`: what the panel does not edit (names, founding date, team size, director, menu, the h1 and the short addresses of the service pages)
- Addresses (the user's wish, 26 December 2026): every service page is at the root, such as `/elektricist/`, drawn by `src/pages/[service].astro`. The four main services keep their database slug, which projects, articles, requests and the panel use; `servicePath` gives the public address (`Service.path`), so never build it from the slug. The old `/sherbimet/<slug>/` addresses redirect with 301 (`src/pages/sherbimet/[slug].ts`), and `RichText.astro` turns such links from the panel into the new address. Never remove these redirects
- Six of the services are pages for one kind of work inside a main service (`services.parent_slug`, since migration 0009). They are edited in the panel like the others. `Astro.locals.services` holds the main services (cards, big menu items, form options) and `Astro.locals.subservices` these pages (small links in the menu, footer, sitemap, llms.txt). A project or article may point to either
- `src/lib/pages.ts`: `getPage(slug, site)`, texts and photos of the static pages (`src/types/page.ts`). Any section that is missing or damaged in the database falls back to `src/data/pages.ts`, which is also the first content. Sections take a `content` prop; never hardcode their text. Detail pages reuse the contact banner of their main page. Service pages also reuse its question box. The banner of a service, project or article is its own "Fotoja kryesore" (`toBanner` in `src/lib/media.ts`); blog category pages use the main blog banner (the user's wish, 23 December 2026)
- `PageImage.astro` for photos chosen in the page editor: a cut-out (`transparent`) stands in front of the design, an ordinary photo fills its side. `RichText.astro` turns `[text](address)` into links: in page paragraphs, FAQ answers, service overviews and article paragraphs
- `src/types/project.ts`: the `Project` type every project page and card uses
- `src/lib/projects.ts`: the only source of projects (`getAllProjects`, `getProjectBySlug`, `getProjectsByCategory`). Drafts and trash never leave it
- `src/types/blog.ts` and `src/lib/blog.ts`: the same boundary for articles (`getAllPosts`, `getPostBySlug`, `getPostsByCategory`, `getCategories`)
- `db/mock/`: the first content. Only `npm run db:seed` reads it
- Photos: `Photo.astro` / `MediaImage.astro` for the media library (`/media/<id>/`). The first library is static, in `public/media/`; photos uploaded in the panel are base64 rows in `media_files`, served by `src/pages/media/`. The browser resizes them before upload, `StaticImage.astro` for design photos. Nothing resizes images on request
- `src/lib/quote-form.ts`: checks and saves the contact form. Spam protection for both forms, in `submitQuote`: a hidden field, five attempts per minute per visitor (`QUOTE_LIMIT`), at least two seconds to fill in, Turnstile, and Astro's origin check. The visitor's IP address is never stored
- Turnstile (the user's wish, 23 December 2026): `FormGuard.astro` in every form, `src/lib/turnstile-client.ts` in the browser, `src/lib/turnstile.ts` on the server, which refuses a form when Cloudflare gives no clear yes. Its script loads only when a visitor touches a form, and the widget shows only when Cloudflare wants a click. The secret `TURNSTILE_SECRET` lives in the Worker; local servers use the public test keys. The widget is registered for energo-sys.com only, so forms on `workers.dev` are refused
- `src/lib/quote-alert.ts`: after a request is saved, emails `ALERT_TO` every form field (name, email, phone, service, message) and no panel link (the user's decision, 23 December 2026). The email is HTML with a plain-text copy, in the user's order: Emri, Telefoni, Email (`-` when empty), Shërbimi (left out when empty), Mesazhi. The look is a calm business email: normal weight, muted grey labels, no boxes, a small footer. HTML tags are stripped and the rest is escaped; the panel keeps the original text. Reply goes to the client's address. It uses the `ALERT_EMAIL` binding (Cloudflare Email Sending, set up for energo-sys.com with its own `cf-bounce` DNS records), which can only send from `ALERT_FROM` to `ALERT_TO`. On the free plan the recipient must be a verified destination address. Never turn on Email Routing: it would take over the Hostinger mailbox. Local servers only simulate the email. A failed email never affects the visitor
- `src/pages/privatesia.astro`: DRAFT privacy page, `noindex` while its draft notice (`notice`, edited in the panel) has text; clear it only after a lawyer has checked the page and it says how long requests are kept, the legal basis for transfers and the effective date. Keep it true to what the site collects
- `src/lib/organization.ts`: the company's structured data, on every page through `BaseLayout.astro`. It comes from Cilësimet: `Organization` until there is an address, then `Electrician` (a `LocalBusiness` type). The home page adds `WebSite`. Hours join only when they name the days (`src/lib/opening-hours.ts`). Pages without their own share image use its default
- `src/pages/llms.txt.ts`: a factual summary for AI tools, built from Cilësimet and the services. Google ignores it. `public/robots.txt` names the AI crawlers and allows them
- `FaqSection.astro` adds `FAQPage` data from the questions on the page; off on `/sherbimet/`, which repeats the home page's questions
- `ContactChat.astro`: the chat button on every page, through `BaseLayout.astro`, with a small form (name, email or phone, message). It posts to `src/pages/kontakti/mesazhi.ts`, which uses the same `submitQuote` as the contact page, so a request may have a phone number and an empty email. Its texts are `chat` in `src/data/site.ts`. It replaced the Messenger links on 23 December 2026 (the user's wish). Never load a third-party chat: the privacy page promises no cookies or tracking
- `JsonLd.astro`: always use it for structured data; it escapes text from the panel
- `db/migrations/`: D1 tables, shared with `../energo-sys-admin`. The online database exists, so never edit a file; add a new one and apply it with `npx cf d1 migrations apply <database id> --dir db/migrations` before deploying
- `db/build-seed.mjs`: turns the mock data into the first database rows. `db/wrangler.jsonc` is for the local database only
- `src/styles/tokens.css`: design tokens
- `src/styles/global.css`: reset and shared utilities
- `src/assets/brand/`: logos
- `cloudflare.config.ts`: Worker and bindings; a production build uses the online D1 database (EU), everything else the local one. `src/middleware.ts` sets security headers; `public/_headers` covers static files only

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
- Hero slides use only confirmed services. The figures in `src/assets/cutouts/` were cut from the existing stock photos
- Inner pages open with `PageHeader.astro` (454 px, white title and breadcrumbs). An ordinary photo covers the whole banner under a dark blue overlay (the user's wish, 23 December 2026); a cut-out stands on the plain dark blue
- Header (`Header.astro`): no "Ballina" item, the logo links home. "Shërbimet" is a link to `/sherbimet/` (the user's wish, for Google sitelinks) that also opens the mega menu (hover, first tap on touch screens, arrow down, Escape); on mobile it is an accordion in the drawer. Both lists come from `services`
- The mega menu is a ruled sheet the full width of the viewport, 70/30, in the client's own colours (set on `.mega`): index numbers, navy titles, a hairline that turns navy on hover, and a pale utility rail. No icons, cards, gradients or glow
- Service pages follow Erepair's service detail page: 850 px content beside a 410 px sidebar with the service list and a quote box. Quote links carry `?sherbimi=<slug>` to preselect the form
- Project pages follow Erepair's project detail page: 850 px content beside a 410 px sidebar (information, quote box). Quote links also carry `projekti` and `kategoria`, which prefill the message
- Section titles use `SplitTitle.astro`, which reveals them word by word
- Reviews (`ReviewsSection.astro`, home page, the user's wish of 23 December 2026): up to nine cards, edited in the panel. A card without a client's name and words is not shown, and the section stays hidden until there is one. Never write a review ourselves, and never add review structured data (Google does not accept a company's reviews of itself)
- Left out because we have no real content: client logos, contact map
- Team (`TeamSection.astro`, home page): names and titles come from energo-sys.com. Portraits are drawn placeholders until real ones arrive; never use stock people here. Its social icons had no links, so they are left out
- Blog posts follow Erepair's blog detail page: 850 px article beside a 410 px sidebar (categories, recent posts, quote box). Filters are real pages, `/blog/kategoria/<slug>/`, so they work without JavaScript
- `PrevNext.astro` and `Photo.astro` are shared by projects and blog
- Adapted: testimonial cards show the work steps, the logo strip shows building types, counters show only confirmed figures, and the price cards are a service carousel (`ServiceCarousel.astro`) with no prices

## Content rules

- Source copy: https://energo-sys.com/. Rewrite it as natural Albanian SEO copy; skip its lorem ipsum
- Never invent facts, clients, projects, reviews, prices, certifications or statistics
- Unknown facts are `null` and are hidden, on the page and in structured data. Never show "për t’u konfirmuar", "Fotot janë ilustruese" or similar notes (the user's decision, 23 December 2026)
- Confirmed by the user on 23 December 2026: phone, address and hours (Cilësimet); legal name "Energo Sys L.L.C.", business number (NUI) 812276576, founding date 6 May 2025, team of 2 and managing director Arton Aliu (`src/data/site.ts`). Name, address and phone must stay identical to the Google Business Profile
- The emergency line and the figures in `WhySection.astro` are hidden while empty (the user's decision, 23 December 2026)
- To confirm: prices, project details, photo rights, and the old site's claims (1,200+ objects, 24/7 line, 100% safety)
- Photos in `src/assets/photos/` come from the old site and look like stock. Never present them as real projects. The site shows no "Foto ilustruese" label on photos (the user's decision, 22 December 2026), even when `media.illustrative` is set
- Mock projects have `isExample: true`, which no longer shows anything on the site (the user's decision, 23 December 2026). Set it to `false` only for a confirmed project, and never write that a mock project was carried out. Mock articles work the same way
- Service pages give general technical guidance only. Prices read "Sipas projektit"; deadlines and warranty are not mentioned
- Each page needs a unique title, description, one `h1`, canonical and OpenGraph; add JSON-LD only for confirmed facts

## Core services

1. Projektime & Matje elektrike
2. Instalime elektrike & Mirëmbajtje (civile and industriale)
3. Smart Home
4. Kamera sigurie & Sisteme alarmi (also fire detection and access control)

Main searches (the user's list, 23 December 2026), one main page each so that pages do not compete: home "inxhinier elektrik Prishtinë"; `/sherbimet/` "shërbime elektrike"; `/inxhinier-elektrik/` (service 1) "inxhinier elektrik", "inxhinieri elektrike", "projektime elektrike"; `/matje-elektrike/`; `/instalime-elektrike/`; `/elektricist/` "elektricist Prishtinë", "elektricist Kosovë", "punime me rrymë"; `/panele-elektrike/`; `/ndricim/`; `/riparime-elektrike/` also "defekte me rrymë", "riparime rryme", "mirëmbajtje elektrike"; `/smart-home/`; `/kamera-sigurie/`; `/sisteme-alarmi/`. Split up on 26 December 2026 (the user's wish). The live texts are in the online database, edited in the panel.

## Phases

- [x] **Task 1:** this file, Astro base, tokens
- [x] **1A and 1B:** all public pages, live on the `energo-sys` Worker
- [x] **2: database and admin panel** (Cloudflare D1; no R2, because the user does not want a payment card; uploaded photos are stored in D1)
  - [x] Step 1: local D1 tables and import of the mock data
  - [x] Step 2: Cloudflare adapter; every page reads D1 on request
  - [x] Step 3: admin panel in Albanian, in its own project `../energo-sys-admin` (own Worker, with its own email and password login)
  - [x] Step 4: contact form saves to `quote_requests`, with spam protection
  - [x] Step 5: online database (EU); site and panel deployed on 22 December 2026

Finish one phase and get approval before starting the next.

## Working rules

- Before calling work done: `npm run check`, `npm run build`, and a look at desktop and mobile widths
- Accessibility: WCAG AA contrast, keyboard access, visible focus, reduced motion
- No secrets in the repo. Keep them in `.env` / `.dev.vars` (ignored) and review the staged diff before each commit
- Commit, push or deploy only when asked.
- Deploy only to the Worker `energo-sys`. Never touch `fustana-me-qera`, `fustanameqera.com` or any other project
