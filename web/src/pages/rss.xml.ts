import type { APIRoute } from 'astro';
import { BASE_PATH, LOCALES, SITE_URL } from '@/constants';
import { home } from '@/i18n/home';
import { modules } from '@/i18n/modules';
import { t } from '@/i18n/ui';
import { escapeXml } from '@/utils/xml';

export const GET: APIRoute = ({ site }) => {
  const base = `${site?.origin ?? SITE_URL}${BASE_PATH}`;
  const items = LOCALES.flatMap((lang) => {
    const pages = [
      { title: t('site.name', lang), description: t('hero.subtitle', lang), path: '' },
      ...modules.map((mod) => ({
        title: `${mod.number < 15 ? t('module.number', lang) + ' ' + mod.number : home[lang].appendix} · ${mod.title[lang]}`,
        description: mod.subtitle[lang],
        path: `modules/${mod.slug}/`,
      })),
    ];
    return pages.map(({ title, description, path }) => `    <item xml:lang="${lang}">
      <title>${escapeXml(title)}</title>
      <link>${base}/${lang}/${path}</link>
      <description>${escapeXml(description)}</description>
    </item>`);
  });

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${LOCALES.map((lang) => escapeXml(t('site.name', lang))).join(' / ')}</title>
    <link>${base}/</link>
    <description>${LOCALES.map((lang) => escapeXml(t('hero.subtitle', lang))).join('. ')}.</description>
    <atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>`;

  return new Response(rss, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
