import { getCollection, type CollectionEntry } from 'astro:content';

import type { CollectionRouteKey } from '@/config/routes';
import { routes } from '@/config/routes';
import type { Lang } from '@/i18n/ui';
import { isLang, langs } from '@/i18n/utils';
import type { Alternates } from '@/types/content';

/**
 * Shared helpers for localized content collections (news, projects).
 * Entry ids look like `sv/my-slug` – the first segment is the language.
 */
type LocalizedCollection = 'news' | 'projects';

export const entryLang = (entry: { id: string }): Lang => {
  const [lang] = entry.id.split('/');
  if (!isLang(lang)) throw new Error(`Content entry "${entry.id}" must live in a <lang>/ folder`);
  return lang;
};

export const entrySlug = (entry: { id: string }): string => entry.id.split('/').slice(1).join('/');

/** Key that pairs translations: explicit `translationKey`, otherwise the filename slug. */
export const translationKey = (entry: { id: string; data: { translationKey?: string } }): string =>
  entry.data.translationKey ?? entrySlug(entry);

export function entryPath(collection: CollectionRouteKey, entry: { id: string }): string {
  return `${routes[collection][entryLang(entry)]}${entrySlug(entry)}/`;
}

/** Published entries in `lang`, newest first. Drafts are only visible in dev. */
export async function getLocalizedEntries<C extends LocalizedCollection>(
  collection: C,
  lang: Lang,
): Promise<CollectionEntry<C>[]> {
  const entries = await getCollection(
    collection,
    (entry) => entryLang(entry) === lang && (import.meta.env.DEV || !entry.data.draft),
  );
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/**
 * Links to the same entry in every language (matched via `translationKey`, defaulting to the filename).
 * Falls back to the collection index when a translation is missing.
 */
export async function getEntryAlternates<C extends LocalizedCollection>(
  collection: C,
  entry: CollectionEntry<C>,
): Promise<Alternates> {
  const siblings = await getCollection(
    collection,
    (other) => translationKey(other) === translationKey(entry),
  );
  return Object.fromEntries(
    langs.map((lang) => {
      const match = siblings.find((s) => entryLang(s) === lang);
      return [lang, match ? entryPath(collection, match) : routes[collection][lang]];
    }),
  ) as Alternates;
}
