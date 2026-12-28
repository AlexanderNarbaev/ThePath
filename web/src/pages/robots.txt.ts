import type { APIRoute } from 'astro';
import { BASE_PATH, SITE_URL } from '@/constants';

export const GET: APIRoute = ({ site }) => {
  const sitemap = `${site?.origin ?? SITE_URL}${BASE_PATH}/sitemap.xml`;
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${sitemap}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
