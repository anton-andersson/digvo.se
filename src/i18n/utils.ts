import { routes, type RouteKey } from '@/config/routes';

import { defaultLang, languages, ui, type Lang, type UiKey } from './ui';

export const langs = Object.keys(languages) as Lang[];

export const isLang = (value: unknown): value is Lang =>
  typeof value === 'string' && value in languages;

/** Resolve the active language from a URL (`/en/...` → en, everything else → sv). */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return isLang(first) ? first : defaultLang;
}

/** Returns a translator bound to `lang`, falling back to the default language. */
export function getTranslator(lang: Lang) {
  return function t(key: UiKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Localized path of a static page. */
export function localizePath(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/** Localized paths of a static page for every language (used for hreflang + switcher). */
export function routeAlternates(key: RouteKey): Record<Lang, string> {
  return routes[key];
}

/** BCP 47 tag used for <html lang>, Intl and og:locale. */
export const localeTag: Record<Lang, string> = { sv: 'sv-SE', en: 'en-GB' };

export const otherLang = (lang: Lang): Lang => (lang === 'sv' ? 'en' : 'sv');
