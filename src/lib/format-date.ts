import type { Lang } from '@/i18n/ui';
import { localeTag } from '@/i18n/utils';

export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(localeTag[lang], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export const toIsoDate = (date: Date): string => date.toISOString().slice(0, 10);
