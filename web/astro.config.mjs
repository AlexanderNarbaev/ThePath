import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';

const base = (process.env.BASE_PATH || '/ThePath').replace(/\/$/, '');

export default defineConfig({
  site: process.env.SITE_URL || 'https://alexandernarbaev.github.io',
  base: base || '/',
  // В статьях храним ссылки от корня сайта. Префикс задаёт площадка публикации.
  markdown: {
    processor: satteri({
      hastPlugins: [{
        name: 'local-links',
        element: {
          filter: ['a'],
          visit(node, ctx) {
            const href = node.properties?.href;
            if (typeof href === 'string' && /^\/(ru|en|es)\//.test(href)) {
              ctx.setProperty(node, 'href', base + href);
            }
          },
        },
      }],
    }),
  },
  integrations: [preact()],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'en', 'es'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
