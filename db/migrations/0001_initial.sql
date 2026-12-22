-- Shared by the public site (energo-sys-ui) and the admin panel (energo-sys-admin).
-- NULL in a fact column means "not confirmed"; the site renders it as "Për t’u konfirmuar".
-- Timestamps are UTC ISO 8601 text. `version` goes up on every save, so an editor working
-- from an old copy is refused. JSON columns hold the matching fields of the site's types,
-- with photos stored as media ids.
-- Never edit this file once the online database exists: add a new migration instead.

-- Files live in public/media under `<id>/<width>.webp`, plus `<id>/og.jpg` for link previews.
-- `width` and `height` are those of the largest copy; `file_name`, `mime_type` and
-- `size_bytes` describe the uploaded original, which is not kept.
CREATE TABLE media (
  id TEXT PRIMARY KEY CHECK (id <> '' AND id NOT GLOB '*[^a-z0-9-]*'),
  file_name TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  width INTEGER NOT NULL CHECK (width > 0),
  height INTEGER NOT NULL CHECK (height > 0),
  size_bytes INTEGER NOT NULL CHECK (size_bytes > 0),
  widths TEXT NOT NULL CHECK (json_valid(widths)),
  alt TEXT NOT NULL CHECK (trim(alt) <> ''),
  illustrative INTEGER NOT NULL DEFAULT 0 CHECK (illustrative IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE TABLE categories (
  id INTEGER PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('project', 'blog')),
  slug TEXT NOT NULL CHECK (slug <> '' AND slug NOT GLOB '*[^a-z0-9-]*'),
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (type, slug)
) STRICT;

CREATE TABLE services (
  slug TEXT PRIMARY KEY CHECK (slug <> '' AND slug NOT GLOB '*[^a-z0-9-]*'),
  sort_order INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  label TEXT NOT NULL,
  icon TEXT NOT NULL,
  menu_text TEXT NOT NULL,
  description TEXT NOT NULL,
  items TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(items)),
  photo_media_id TEXT NOT NULL REFERENCES media (id) ON DELETE RESTRICT,
  page TEXT NOT NULL CHECK (json_valid(page)),
  seo_title TEXT NOT NULL,
  seo_description TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

-- A draft may be incomplete; the API checks the full content before publishing.
CREATE TABLE projects (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug <> '' AND slug NOT GLOB '*[^a-z0-9-]*'),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  category_id INTEGER REFERENCES categories (id) ON DELETE RESTRICT,
  service_slug TEXT REFERENCES services (slug) ON DELETE RESTRICT,
  summary TEXT NOT NULL DEFAULT '',
  is_example INTEGER NOT NULL DEFAULT 0 CHECK (is_example IN (0, 1)),
  client TEXT,
  location TEXT,
  year TEXT,
  cover_media_id TEXT REFERENCES media (id) ON DELETE RESTRICT,
  overview TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(overview)),
  challenge TEXT NOT NULL DEFAULT '{"text":[],"photo":null}' CHECK (json_valid(challenge)),
  solution TEXT NOT NULL DEFAULT '{"text":[],"points":[],"photo":null}' CHECK (json_valid(solution)),
  steps TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(steps)),
  specs TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(specs)),
  gallery TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(gallery)),
  seo_title TEXT,
  seo_description TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  CHECK (status = 'draft' OR (category_id IS NOT NULL AND service_slug IS NOT NULL AND cover_media_id IS NOT NULL))
) STRICT;

CREATE INDEX projects_listing ON projects (deleted_at, status, sort_order);

-- Listing order: newest `published_on` first, then `sort_order` for undated articles.
CREATE TABLE posts (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug <> '' AND slug NOT GLOB '*[^a-z0-9-]*'),
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  sort_order INTEGER NOT NULL DEFAULT 0,
  title TEXT NOT NULL,
  category_id INTEGER REFERENCES categories (id) ON DELETE RESTRICT,
  service_slug TEXT REFERENCES services (slug) ON DELETE RESTRICT,
  summary TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  is_example INTEGER NOT NULL DEFAULT 0 CHECK (is_example IN (0, 1)),
  published_on TEXT CHECK (published_on IS date(published_on)),
  author TEXT,
  cover_media_id TEXT REFERENCES media (id) ON DELETE RESTRICT,
  body TEXT NOT NULL DEFAULT '[]' CHECK (json_valid(body)),
  seo_title TEXT,
  seo_description TEXT,
  version INTEGER NOT NULL DEFAULT 1,
  deleted_at TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  CHECK (status = 'draft' OR (category_id IS NOT NULL AND service_slug IS NOT NULL AND cover_media_id IS NOT NULL))
) STRICT;

CREATE INDEX posts_listing ON posts (deleted_at, status, published_on DESC, sort_order);

CREATE TABLE tags (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE CHECK (slug <> '' AND slug NOT GLOB '*[^a-z0-9-]*'),
  name TEXT NOT NULL
) STRICT;

CREATE TABLE post_tags (
  post_id INTEGER NOT NULL REFERENCES posts (id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags (id) ON DELETE RESTRICT,
  PRIMARY KEY (post_id, tag_id)
) STRICT, WITHOUT ROWID;

CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

-- Personal data: store only what the contact form asks for, never an IP address.
CREATE TABLE quote_requests (
  id INTEGER PRIMARY KEY,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'closed')),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service_slug TEXT REFERENCES services (slug) ON DELETE SET NULL,
  message TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE INDEX quote_requests_inbox ON quote_requests (status, created_at DESC);

-- Never copy a client's personal data into `details`.
CREATE TABLE audit_log (
  id INTEGER PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  entity TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  details TEXT CHECK (details IS NULL OR json_valid(details)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
) STRICT;

CREATE INDEX audit_log_recent ON audit_log (created_at DESC);
