import { env } from 'cloudflare:workers';
import type { Project } from '../types/project';
import { isPhoto, mediaColumns, photoFinder, toBanner, type MediaRow } from './media';

/**
 * The only place that knows where projects come from: the D1 database that the admin panel
 * edits. Drafts and trashed projects never leave this file.
 */
const published = "projects.status = 'published' AND projects.deleted_at IS NULL";

interface ProjectRow {
  slug: string;
  title: string;
  category: string;
  service_slug: string;
  summary: string;
  is_example: number;
  client: string | null;
  location: string | null;
  year: string | null;
  cover_media_id: string;
  overview: string;
  challenge: string;
  solution: string;
  steps: string;
  specs: string;
  gallery: string;
  seo_title: string | null;
  seo_description: string | null;
  updated_at: string;
}

/** Every published project, in the order set in the admin panel. */
export async function getAllProjects(): Promise<Project[]> {
  const [projects, media] = await env.DB.batch([
    env.DB.prepare(
      `SELECT projects.*, categories.name AS category FROM projects
       JOIN categories ON categories.id = projects.category_id
       WHERE ${published} ORDER BY projects.sort_order, projects.id`,
    ),
    env.DB.prepare(
      `SELECT ${mediaColumns} FROM media WHERE id IN (
         SELECT cover_media_id FROM projects WHERE ${published}
         UNION SELECT challenge ->> '$.photo' FROM projects WHERE ${published}
         UNION SELECT solution ->> '$.photo' FROM projects WHERE ${published}
         UNION SELECT photo.value FROM projects, json_each(projects.gallery) AS photo WHERE ${published})`,
    ),
  ]);
  const rows = media.results as MediaRow[];
  const findPhoto = photoFinder(rows);
  return (projects.results as unknown as ProjectRow[]).map((row) => {
    const challenge = JSON.parse(row.challenge);
    const solution = JSON.parse(row.solution);
    return {
      slug: row.slug,
      title: row.title,
      category: row.category,
      serviceSlug: row.service_slug,
      summary: row.summary,
      isExample: row.is_example === 1,
      client: row.client,
      location: row.location,
      year: row.year,
      cover: findPhoto(row.cover_media_id)!, // guaranteed by a foreign key
      banner: toBanner(rows.find(({ id }) => id === row.cover_media_id)!),
      overview: JSON.parse(row.overview),
      challenge: { ...challenge, photo: findPhoto(challenge.photo) },
      solution: { ...solution, photo: findPhoto(solution.photo) },
      steps: JSON.parse(row.steps),
      specs: JSON.parse(row.specs),
      gallery: (JSON.parse(row.gallery) as string[]).map(findPhoto).filter(isPhoto),
      seoTitle: row.seo_title,
      seoDescription: row.seo_description,
      updatedAt: row.updated_at,
    };
  });
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await getAllProjects()).find((project) => project.slug === slug);
}

export async function getProjectsByCategory(category: string): Promise<Project[]> {
  return (await getAllProjects()).filter((project) => project.category === category);
}
