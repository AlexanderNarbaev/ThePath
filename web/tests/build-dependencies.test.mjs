import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

// Проверяем именно те зависимости, которые Node разрешит для двух цепочек сборки.
const require = createRequire(import.meta.url);
const fromAstro = createRequire(require.resolve('astro'));
const fromPreact = createRequire(require.resolve('@astrojs/preact'));
const fromPreset = createRequire(fromPreact.resolve('@preact/preset-vite'));
const fromPrerender = createRequire(fromPreset.resolve('vite-prerender-plugin'));

test('Пререндеринг сохраняет текст, язык документа и адреса локальных страниц', async () => {
  const { parseLinks } = await import(fromPreset.resolve('vite-prerender-plugin/parse'));
  const { parse } = fromPrerender('node-html-parser');
  const page = parse('<html><head><title>Start</title></head><body><main></main></body></html>');
  page.querySelector('html').setAttribute('lang', 'ar');
  page.querySelector('head title').set_content('الاختيار');
  page.querySelector('main').insertAdjacentHTML('afterbegin',
    '<a href="/ThePath/ar/">العربية</a><a target="_self" href="/ThePath/ru/">Русский</a>' +
    '<a target="_blank" href="https://example.org/">別</a><a id="end">☀</a>');
  assert.equal(page.querySelector('html[lang="ar"] > head title').text, 'الاختيار');
  assert.deepEqual(parseLinks(page.toString()), ['/ThePath/ar/', '/ThePath/ru/']);
});

test('SVGO применяет CSS к нужным элементам SVG и сохраняет текст', async () => {
  const { optimize } = await import(fromAstro.resolve('svgo'));
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' +
    '<style>g > .sun { fill: red } g > path { stroke: blue }</style>' +
    '<g><circle class="sun" cx="6" cy="6" r="4"/><path d="M1 2h4"/></g><title>Солнце</title></svg>';
  const { data } = optimize(svg, { plugins: ['inlineStyles', 'convertStyleToAttrs'] });
  assert.match(data, /<circle [^>]*fill="red"/);
  assert.match(data, /<path [^>]*stroke="blue"/);
  assert.doesNotMatch(data, /<path [^>]*fill="red"/);
  assert.ok(data.includes('Солнце'));
});
