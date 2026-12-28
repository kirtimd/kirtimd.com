import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Note = CollectionEntry<'garden'>;
export type Project = CollectionEntry<'projects'>;

/** published notes, newest planted first. drafts are left out of the build. */
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('garden', ({ data }) => !data.draft);
  return notes.sort((a, b) => b.data.planted.valueOf() - a.data.planted.valueOf());
}

/** projects in their set order. */
export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** a project's notes: the garden notes whose `project` matches its slug. */
export async function getProjectNotes(slug: string): Promise<Note[]> {
  return (await getNotes()).filter((n) => n.data.project.id === slug);
}

export async function getReadme() {
  const entry = await getEntry('readme', 'readme');
  if (!entry) throw new Error('src/content/readme.md is missing');
  return entry;
}

/** ISO date, as the design uses everywhere: 2026-12-26 */
export const iso = (d: Date) => d.toISOString().slice(0, 10);
