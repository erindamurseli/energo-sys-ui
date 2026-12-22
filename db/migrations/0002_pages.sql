-- Static pages (Home, Rreth nesh, Kontakti…), edited in the admin panel.
-- `pages` and `page_sections` hold what visitors see. `draft` is the complete unpublished
-- edit, or NULL; saving a draft never changes the live page.
CREATE TABLE pages (
  slug TEXT PRIMARY KEY CHECK (slug <> '' AND slug NOT GLOB '*[^a-z0-9-]*'),
  path TEXT NOT NULL UNIQUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  hero_media_id TEXT REFERENCES media (id) ON DELETE RESTRICT,
  seo_title TEXT NOT NULL,
  seo_description TEXT NOT NULL,
  draft TEXT CHECK (draft IS NULL OR json_valid(draft)),
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE TABLE page_sections (
  page_slug TEXT NOT NULL REFERENCES pages (slug) ON DELETE CASCADE,
  key TEXT NOT NULL,
  content TEXT NOT NULL CHECK (json_valid(content)),
  PRIMARY KEY (page_slug, key)
) STRICT, WITHOUT ROWID;

-- 1 = cut-out without a background, which page banners place in front of the design.
ALTER TABLE media ADD COLUMN transparent INTEGER NOT NULL DEFAULT 0 CHECK (transparent IN (0, 1));
