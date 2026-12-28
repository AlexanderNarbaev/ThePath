import type { APIRoute } from 'astro';
import { BASE_PATH, type Lang } from '@/constants';
import { t } from '@/i18n/ui';
import { getLangPaths } from '@/utils/static-paths';

export const getStaticPaths = getLangPaths;

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  return Response.json({
    name: t('site.name', lang),
    short_name: t('site.short', lang),
    description: t('hero.subtitle', lang),
    start_url: `${BASE_PATH}/${lang}/`,
    display: 'standalone',
    background_color: '#0a0a14',
    theme_color: '#e6c17b',
    icons: [{ src: `${BASE_PATH}/favicon.ico`, sizes: '32x32', type: 'image/x-icon' }],
    lang,
    dir: lang === 'ar' ? 'rtl' : 'ltr',
  });
};
