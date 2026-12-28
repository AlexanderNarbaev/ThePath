import type { APIRoute } from 'astro';
import { BASE_PATH, LOCALES, SITE_URL } from '@/constants';
import { modules } from '@/i18n/modules';
import { paths } from '@/i18n/paths';

export const GET: APIRoute = ({ site }) => {
  const base = `${site?.origin ?? SITE_URL}${BASE_PATH}`;
  const routes = [
    '', 'start/', 'project/', 'treatise/', 'map/', 'manifesto/', 'glossary/', 'questions/', 'community/', 'contact/', 'simulator/',
    ...modules.map((mod) => `modules/${mod.slug}/`),
    ...paths.map((path) => `paths/${path.id}/`),
  ];

  const entries = routes.flatMap((route) => {
    const alternatives = LOCALES.map((lang) =>
      `    <xhtml:link rel="alternate" hreflang="${lang}" href="${base}/${lang}/${route}" />`
    ).join('\n');
    return LOCALES.map((lang) => `  <url>
    <loc>${base}/${lang}/${route}</loc>
${alternatives}
  </url>`);
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
