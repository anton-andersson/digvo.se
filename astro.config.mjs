// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production URL. Builds for any other URL (e.g. staging) are kept out of search engines,
// see src/pages/robots.txt.ts and src/components/seo/Seo.astro.
const PRODUCTION_URL = 'https://digvo.se';
const site = process.env.SITE_URL ?? PRODUCTION_URL;

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'sv',
    locales: ['sv', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    sitemap({
      i18n: { defaultLocale: 'sv', locales: { sv: 'sv-SE', en: 'en-GB' } },
      // Style page stays out of the sitemap until the graphical profile is final.
      filter: (page) => !/\/(grafisk-profil|en\/brand)\/?$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
