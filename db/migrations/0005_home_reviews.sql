-- The home page's customer reviews. The cards start empty; real reviews are added in the panel.
-- An unpublished edit gets the section too, or the panel could not save it.
INSERT OR IGNORE INTO page_sections (page_slug, key, content)
SELECT slug, 'reviews', '{"tagline":"Vlerësime","title":"Çfarë thonë klientët tanë","items":[{"name":"","service":"","rating":5,"quote":""},{"name":"","service":"","rating":5,"quote":""},{"name":"","service":"","rating":5,"quote":""}],"action":{"label":"Vlerësimet në Google","href":"https://g.page/r/CYi4fHUmMV57EBM/"}}'
FROM pages WHERE slug = 'home';

UPDATE pages
SET draft = json_insert(draft, '$.sections.reviews', json((SELECT content FROM page_sections WHERE page_slug = 'home' AND key = 'reviews')))
WHERE slug = 'home' AND draft IS NOT NULL;
