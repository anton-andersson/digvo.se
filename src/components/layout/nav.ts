import { mainNav } from '@/config/site';
import type { Lang } from '@/i18n/ui';
import { localizePath, getTranslator } from '@/i18n/utils';

export type NavItem = { href: string; label: string; active: boolean };

/** Builds the localized main navigation for the current URL. */
export function buildNav(lang: Lang, pathname: string): NavItem[] {
  const t = getTranslator(lang);
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return mainNav.map(({ key, labelKey }) => {
    const href = localizePath(key, lang);
    return { href, label: t(labelKey), active: normalized.startsWith(href) };
  });
}
