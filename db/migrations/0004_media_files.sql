-- Photos uploaded in the panel, already resized by the browser. There is no R2, so each size is
-- one row of base64 text (D1 allows 2 MB per row). The first library stays in public/media.
CREATE TABLE media_files (
  media_id TEXT NOT NULL REFERENCES media (id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mime_type TEXT NOT NULL CHECK (mime_type IN ('image/webp', 'image/jpeg', 'image/png')),
  data TEXT NOT NULL CHECK (data <> ''),
  PRIMARY KEY (media_id, name)
) STRICT;
