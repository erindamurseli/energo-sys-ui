import { projects } from '../data/projects';
import type { Project } from '../types/project';

/**
 * The only place that knows where projects come from. Pages call these functions and
 * already await them, so moving to an API or database changes this file alone.
 *
 * TO SWITCH TO AN API, replace the body of `loadProjects`, for example:
 *
 *   const response = await fetch(`${import.meta.env.PROJECTS_API_URL}/projects`);
 *   if (!response.ok) throw new Error(`Projects API answered ${response.status}`);
 *   const rows: ApiProject[] = await response.json();
 *   return rows.map(toProject); // map each row to the `Project` type
 *
 * Keep keys and tokens in `.env` / `.dev.vars`, never here.
 *
 * With the current static output, new projects appear after the next build. To show them
 * without a build, see the note in `src/pages/projektet/[slug].astro`.
 */
async function loadProjects(): Promise<Project[]> {
  return projects;
}

/** Every project, in display order. */
export async function getAllProjects(): Promise<Project[]> {
  return loadProjects();
}

/** API version: fetch `/projects/${slug}` and return `undefined` on a 404. */
export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await loadProjects()).find((project) => project.slug === slug);
}

/** API version: fetch `/projects?category=…`. */
export async function getProjectsByCategory(category: string): Promise<Project[]> {
  return (await loadProjects()).filter((project) => project.category === category);
}
