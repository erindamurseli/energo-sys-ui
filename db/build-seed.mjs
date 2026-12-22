// Writes db/.wrangler/seed.sql from the mock data. Plain INSERTs, so importing into a
// database that already has this content fails instead of overwriting it.
import { mkdir, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { photos, posts, projects, servicePages, services, site } from './load-mock.mjs';
import { variantWidths } from './photo-sizes.mjs';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));

const literal = (value) => {
  if (value === null) return 'NULL';
  if (typeof value === 'boolean') return value ? '1' : '0';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') return `'${value.replaceAll("'", "''")}'`;
  if (typeof value === 'object') return literal(JSON.stringify(value));
  throw new TypeError(`Cannot store ${typeof value}`);
};
const insert = (table, row) =>
  `INSERT INTO ${table} (${Object.keys(row).join(', ')}) VALUES (${Object.values(row).map(literal).join(', ')});`;

const altById = new Map(Object.values(photos).map((photo) => [photo.src.replace(/\.webp$/, ''), photo.alt]));
/** Alt text is stored once per photo; a different text on one page is reported and dropped. */
const mediaId = (photo) => {
  if (photo === null) return null;
  const id = photo.src.replace(/\.webp$/, '');
  if (altById.get(id) !== photo.alt) console.warn(`Alt text of ${id} not imported: ${photo.alt}`);
  return id;
};
const slugify = (text) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sql = [];

for (const photo of Object.values(photos)) {
  const file = path(`../src/assets/photos/${photo.src}`);
  const original = await sharp(file).metadata();
  const widths = variantWidths(original.width);
  const width = widths.at(-1);
  const height = Math.round((original.height * width) / original.width);
  const { size } = await stat(file);
  sql.push(
    insert('media', {
      id: mediaId(photo),
      file_name: photo.src,
      mime_type: 'image/webp',
      width,
      height,
      size_bytes: size,
      widths,
      alt: photo.alt,
      illustrative: photo.illustrative,
    }),
  );
}

services.forEach((service, index) => {
  const { metaTitle, metaDescription, photo, ...page } = servicePages[service.slug];
  sql.push(
    insert('services', {
      slug: service.slug,
      sort_order: index,
      title: service.title,
      label: service.label,
      icon: service.icon,
      menu_text: service.menuText,
      description: service.description,
      items: service.items,
      photo_media_id: mediaId(photo),
      page: { ...page, highlights: page.highlights.map((item) => ({ ...item, photo: mediaId(item.photo) })) },
      seo_title: metaTitle,
      seo_description: metaDescription,
    }),
  );
});

const categoryIds = new Map();
const addCategory = (type, slug, name, description) => {
  if (categoryIds.has(`${type}/${slug}`)) return;
  const id = categoryIds.size + 1;
  categoryIds.set(`${type}/${slug}`, id);
  sql.push(insert('categories', { id, type, slug, name, description, sort_order: id }));
};
for (const { category } of projects) addCategory('project', slugify(category), category, '');
for (const { category } of posts) addCategory('blog', category.slug, category.name, category.description);

projects.forEach((project, index) => {
  sql.push(
    insert('projects', {
      slug: project.slug,
      status: 'published',
      sort_order: index,
      title: project.title,
      category_id: categoryIds.get(`project/${slugify(project.category)}`),
      service_slug: project.serviceSlug,
      summary: project.summary,
      is_example: project.isExample,
      client: project.client,
      location: project.location,
      year: project.year,
      cover_media_id: mediaId(project.cover),
      overview: project.overview,
      challenge: { ...project.challenge, photo: mediaId(project.challenge.photo) },
      solution: { ...project.solution, photo: mediaId(project.solution.photo) },
      steps: project.steps,
      specs: project.specs,
      gallery: project.gallery.map(mediaId),
    }),
  );
});

posts.forEach((post, index) => {
  sql.push(
    insert('posts', {
      slug: post.slug,
      status: 'published',
      sort_order: index,
      title: post.title,
      category_id: categoryIds.get(`blog/${post.category.slug}`),
      service_slug: post.serviceSlug,
      summary: post.summary,
      description: post.description,
      is_example: post.isExample,
      published_on: post.date,
      author: post.author,
      cover_media_id: mediaId(post.cover),
      body: post.body.map((block) =>
        block.type === 'photos' ? { ...block, photos: block.photos.map(mediaId) } : block,
      ),
    }),
  );
});

// null = the company has not confirmed the fact yet.
const settings = {
  email: site.email,
  phone: site.phone,
  address: site.address,
  hours: site.hours,
  emergency: site.emergency,
  years_experience: null,
  projects_completed: null,
  clients: null,
  facebook: site.facebook,
  instagram: null,
  linkedin: null,
  seo_title: 'Energo Sys | Inxhinieri Elektrike në Kosovë',
  seo_description:
    'Projektime dhe matje elektrike, instalime civile e industriale, Smart Home dhe sisteme sigurie në të gjithë Kosovën. Kërkoni ofertë nga Energo Sys.',
};
for (const [key, value] of Object.entries(settings)) sql.push(insert('settings', { key, value }));

await mkdir(path('.wrangler'), { recursive: true });
await writeFile(path('.wrangler/seed.sql'), `${sql.join('\n')}\n`);
console.log(`${sql.length} rows written to db/.wrangler/seed.sql`);
