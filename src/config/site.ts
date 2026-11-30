import type { UiKey } from '@/i18n/ui';

import type { RouteKey } from './routes';

/**
 * Company information. TODO: replace placeholders with real details.
 */
export const site = {
  name: 'Digvo AB',
  shortName: 'Digvo',
  url: 'https://digvo.se',
  email: 'info@digvo.se',
  phone: '+46 73 623 43 88',
  address: {
    street: 'Kämnärsvägen 23F',
    postalCode: '22646',
    city: 'Lund',
    country: { sv: 'Sverige', en: 'Sweden' },
  },
  orgNr: '559353-2772',
  social: {
    linkedin: 'https://www.linkedin.com/company/digvo',
  },
} as const;

/** True when building for the production domain (not staging or a local preview). */
export const isProductionSite = (url: URL | undefined): boolean => url?.origin === site.url;

/** Main navigation, in display order. */
export const mainNav: { key: RouteKey; labelKey: UiKey }[] = [
  { key: 'news', labelKey: 'nav.news' },
  { key: 'projects', labelKey: 'nav.projects' },
  { key: 'about', labelKey: 'nav.about' },
  { key: 'contact', labelKey: 'nav.contact' },
];
