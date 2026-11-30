import type { APIRoute } from 'astro';

import { isProductionSite } from '@/config/site';

/** Production allows crawling; every other build (staging, previews) blocks it. */
export const GET: APIRoute = ({ site }) => {
  const body = isProductionSite(site)
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
