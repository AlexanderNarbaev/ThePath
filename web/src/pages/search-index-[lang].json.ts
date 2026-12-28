import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LOCALES, type Lang } from '../constants';
import { modules as moduleMeta } from '../i18n/modules';

export function getStaticPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/\|/g, ' ')
    .replace(/[*_~]{1,3}([^*_~]+)[*_~]{1,3}/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export const GET: APIRoute = async ({ params }) => {
  const lang = params.lang as Lang;
  const entries = await getCollection('modules', (e) => e.data.lang === lang);
  const index = entries.map((e) => {
    const slug = e.id.split('/').pop() || e.id;
    const meta = moduleMeta.find((m) => m.slug === slug);
    return {
      slug,
      number: e.data.module_number,
      title: meta?.title[lang] ?? e.data.title,
      subtitle: meta?.subtitle[lang] ?? e.data.subtitle ?? '',
      text: stripMarkdown(e.body ?? ''),
    };
  });
  const pages = await getCollection('pages', e => e.data.lang === lang && e.id !== lang);
  const readings = pages.map(e => ({
    slug: e.id.split('/').pop(), number: null, title: e.data.title,
    text: e.data.title + ' ' + stripMarkdown(e.body ?? ''),
  }));
  return new Response(JSON.stringify([...readings, ...index]), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
