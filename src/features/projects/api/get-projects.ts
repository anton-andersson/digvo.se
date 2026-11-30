import type { CollectionEntry } from 'astro:content';

import type { Lang } from '@/i18n/ui';
import { entryPath, entrySlug, getEntryAlternates, getLocalizedEntries } from '@/lib/content';

export type ProjectEntry = CollectionEntry<'projects'>;

export const getProjects = (lang: Lang) => getLocalizedEntries('projects', lang);

/** Featured projects first; falls back to the latest projects if none are flagged. */
export async function getFeaturedProjects(lang: Lang, limit = 2): Promise<ProjectEntry[]> {
  const projects = await getProjects(lang);
  const featured = projects.filter((p) => p.data.featured);
  return (featured.length ? featured : projects).slice(0, limit);
}

export const projectPath = (entry: ProjectEntry) => entryPath('projects', entry);

export const getProjectAlternates = (entry: ProjectEntry) => getEntryAlternates('projects', entry);

/** `getStaticPaths` helper for the project detail routes. */
export async function getProjectStaticPaths(lang: Lang) {
  const entries = await getProjects(lang);
  return entries.map((entry) => ({ params: { slug: entrySlug(entry) }, props: { entry } }));
}
