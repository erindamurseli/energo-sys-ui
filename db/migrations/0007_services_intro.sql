-- Optional intro text on Shërbimet, empty until it is written in the panel. An unpublished edit gets the section too, or the panel could not save it.
INSERT OR IGNORE INTO page_sections (page_slug, key, content)
SELECT slug, 'intro', '{"text":""}' FROM pages WHERE slug = 'sherbimet';

UPDATE pages
SET draft = json_insert(draft, '$.sections.intro', json('{"text":""}'))
WHERE slug = 'sherbimet' AND draft IS NOT NULL;
