import type { Lang } from '@/i18n/ui';

/**
 * Graphical profile – PLACEHOLDER CONTENT.
 * Colour *values* live in src/styles/global.css; this file only describes
 * which tokens exist and how they should be used.
 */
type L = Record<Lang, string>;

export type ColorToken = { token: string; name: string };
export type ColorGroup = { id: string; title: L; description: L; tokens: ColorToken[] };

const scale = (prefix: string, steps: number[]): ColorToken[] =>
  steps.map((step) => ({ token: `--color-${prefix}-${step}`, name: `${prefix}-${step}` }));

export const colorGroups: ColorGroup[] = [
  {
    id: 'brand',
    title: { sv: 'Primärfärg', en: 'Primary colour' },
    description: {
      sv: 'Används för logotyp, rubriker i mörka ytor, knappar och länkar. 600–800 är huvudtonerna.',
      en: 'Used for the logo, dark surfaces, buttons and links. 600–800 are the main tones.',
    },
    tokens: scale('brand', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]),
  },
  {
    id: 'accent',
    title: { sv: 'Accentfärg', en: 'Accent colour' },
    description: {
      sv: 'Används sparsamt för att lyfta fram viktiga handlingar och detaljer.',
      en: 'Used sparingly to highlight important actions and details.',
    },
    tokens: scale('accent', [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]),
  },
  {
    id: 'neutral',
    title: { sv: 'Neutrala färger', en: 'Neutral colours' },
    description: {
      sv: 'Text, bakgrunder och linjer.',
      en: 'Text, backgrounds and lines.',
    },
    tokens: [
      { token: '--color-ink', name: 'ink' },
      { token: '--color-ink-muted', name: 'ink-muted' },
      { token: '--color-ink-subtle', name: 'ink-subtle' },
      { token: '--color-line', name: 'line' },
      { token: '--color-surface-muted', name: 'surface-muted' },
      { token: '--color-surface', name: 'surface' },
    ],
  },
];

export const typeScale: { label: L; className: string; sample: L; spec: string }[] = [
  {
    label: { sv: 'Rubrik 1', en: 'Heading 1' },
    className: 'font-display text-5xl font-bold tracking-tight',
    sample: { sv: 'Digitala lösningar', en: 'Digital solutions' },
    spec: 'Display · 48/1.1 · Bold',
  },
  {
    label: { sv: 'Rubrik 2', en: 'Heading 2' },
    className: 'font-display text-3xl font-bold tracking-tight',
    sample: { sv: 'Som håller över tid', en: 'That stand the test of time' },
    spec: 'Display · 30/1.2 · Bold',
  },
  {
    label: { sv: 'Rubrik 3', en: 'Heading 3' },
    className: 'font-display text-xl font-semibold',
    sample: { sv: 'Enkelhet och kvalitet', en: 'Simplicity and quality' },
    spec: 'Display · 20/1.4 · Semibold',
  },
  {
    label: { sv: 'Brödtext', en: 'Body' },
    className: 'font-sans text-lg text-ink-muted',
    sample: {
      sv: 'Vi hjälper företag att utveckla hållbara, användarvänliga och skalbara digitala produkter.',
      en: 'We help companies develop sustainable, user-friendly and scalable digital products.',
    },
    spec: 'Sans · 18/1.6 · Regular',
  },
  {
    label: { sv: 'Liten text', en: 'Small' },
    className: 'font-sans text-sm text-ink-subtle',
    sample: { sv: 'Publicerad 30 november 2026', en: 'Published 30 November 2026' },
    spec: 'Sans · 14/1.5 · Regular',
  },
];

export const logoRules: { do: L[]; dont: L[] } = {
  do: [
    {
      sv: 'Använd logotypen i originalfärger på ljus bakgrund.',
      en: 'Use the logo in original colours on light backgrounds.',
    },
    {
      sv: 'Använd vit ordbild på mörka bakgrunder.',
      en: 'Use the white wordmark on dark backgrounds.',
    },
    {
      sv: 'Lämna en frizon motsvarande symbolens höjd / 2 runt logotypen.',
      en: 'Keep clear space of half the symbol height around the logo.',
    },
  ],
  dont: [
    { sv: 'Sträck inte ut eller förvräng logotypen.', en: "Don't stretch or distort the logo." },
    { sv: 'Byt inte färger utanför profilen.', en: "Don't change colours outside the profile." },
    { sv: 'Placera inte logotypen på röriga bilder.', en: "Don't place the logo on busy images." },
  ],
};

export const shapeTokens: { token: string; label: L }[] = [
  { token: '--radius-card', label: { sv: 'Kort', en: 'Card' } },
  { token: '--radius-button', label: { sv: 'Knapp', en: 'Button' } },
];

export const imagery: L[] = [
  {
    sv: 'Ljusa, naturliga bilder med människor i verkliga arbetsmiljöer.',
    en: 'Bright, natural photos of people in real work environments.',
  },
  { sv: 'Undvik generiska stockbilder.', en: 'Avoid generic stock photos.' },
  {
    sv: 'Illustrationer i primär- och accentfärg, enkla geometriska former.',
    en: 'Illustrations in primary and accent colours, simple geometric shapes.',
  },
];

export const toneOfVoice: { title: L; text: L }[] = [
  {
    title: { sv: 'Rak', en: 'Direct' },
    text: { sv: 'Vi säger det enkelt och utan krångel.', en: 'We say it simply, without fuss.' },
  },
  {
    title: { sv: 'Varm', en: 'Warm' },
    text: { sv: 'Vi är personliga och hjälpsamma.', en: 'We are personal and helpful.' },
  },
  {
    title: { sv: 'Kunnig', en: 'Knowledgeable' },
    text: {
      sv: 'Vi förklarar utan att krångla till det.',
      en: 'We explain without overcomplicating.',
    },
  },
];
