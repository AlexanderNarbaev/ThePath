import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';

const base = (process.env.BASE_PATH || '/ThePath').replace(/\/$/, '');

// GitVerse Pages ограничивает имена файлов. У динамического маршрута Astro
// стандартное имя стиля может содержать две точки подряд.
const mirror = base === '/thepath';
const assetFileNames = 'assets/style-[hash][extname]';
const jsFile = ({ name }) => 'assets/' + name.replace(/[^a-zA-Z0-9_-]/g, '-') + '-[hash].js';

export default defineConfig({
  build: { assets: mirror ? 'assets' : '_astro' },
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
            if (typeof href === 'string' && /^\/(ru|en|es|fr|de|pt|zh|ar|hi)\//.test(href)) {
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
    ...(mirror && {
      build: { rolldownOptions: { output: { assetFileNames } } },
      environments: {
        client: {
          build: {
            rolldownOptions: {
              output: { entryFileNames: jsFile, chunkFileNames: jsFile, assetFileNames },
            },
          },
        },
      },
    }),
  },
  i18n: {
    defaultLocale: 'ru',
    locales: ['ru', 'en', 'es', 'fr', 'de', 'pt', 'zh', 'ar', 'hi'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
