import type { APIRoute } from 'astro';
import { t, type Lang } from '@/i18n/ui';
import { getLangPaths } from '@/utils/static-paths';
import { escapeXml } from '@/utils/xml';

export const getStaticPaths = getLangPaths;

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" lang="${lang}" direction="${lang === 'ar' ? 'rtl' : 'ltr'}">
  <rect width="1200" height="630" fill="#0a0a14"/>
  <circle cx="600" cy="235" r="165" fill="none" stroke="#e6c17b" stroke-width="3" opacity="0.6"/>
  <path d="M600 70 Q760 235 600 400 Q440 235 600 70" fill="none" stroke="#e6c17b" stroke-width="2.5" opacity="0.8"/>
  <text x="600" y="485" text-anchor="middle" font-family="serif" font-size="48" font-weight="700" fill="#fafaf5">${escapeXml(t('site.name', lang))}</text>
  <text x="600" y="540" text-anchor="middle" font-family="serif" font-size="26" fill="#e6c17b">${escapeXml(t('hero.subtitle', lang))}</text>
</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } });
};
