import type { CollectionEntry } from 'astro:content';

import type { Lang } from '@/i18n/ui';
import { entryPath, entrySlug, getEntryAlternates, getLocalizedEntries } from '@/lib/content';

export type NewsEntry = CollectionEntry<'news'>;

export const getNews = (lang: Lang) => getLocalizedEntries('news', lang);

export async function getLatestNews(lang: Lang, limit = 3): Promise<NewsEntry[]> {
  return (await getNews(lang)).slice(0, limit);
}

export const newsPath = (entry: NewsEntry) => entryPath('news', entry);

export const getNewsAlternates = (entry: NewsEntry) => getEntryAlternates('news', entry);

/** `getStaticPaths` helper for the news detail routes. */
export async function getNewsStaticPaths(lang: Lang) {
  const entries = await getNews(lang);
  return entries.map((entry) => ({ params: { slug: entrySlug(entry) }, props: { entry } }));
}
