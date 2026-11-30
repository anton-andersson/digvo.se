import type { Lang } from '@/i18n/ui';

/**
 * Localized paths for every static page. Swedish (default locale) has no prefix.
 * Add a page here first, then create the matching files in src/pages.
 */
export const routes = {
  home: { sv: '/', en: '/en/' },
  news: { sv: '/nyheter/', en: '/en/news/' },
  projects: { sv: '/projekt/', en: '/en/projects/' },
  about: { sv: '/om-oss/', en: '/en/about/' },
  contact: { sv: '/kontakt/', en: '/en/contact/' },
  brand: { sv: '/grafisk-profil/', en: '/en/brand/' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

/** Collections with per-entry detail pages live under these route keys. */
export type CollectionRouteKey = Extract<RouteKey, 'news' | 'projects'>;
