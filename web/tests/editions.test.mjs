import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const choice = {
  ru: 'Это мой выбор.',
  en: 'This is my choice.',
  es: 'Esta es mi elección.',
  de: 'Das ist meine Entscheidung.',
  fr: 'C’est mon choix.',
  pt: 'Esta é a minha escolha.',
  zh: '这是我的选择。',
  ar: 'هذا اختياري.',
  hi: 'यह मेरा चुनाव है।',
};

const content = new URL('../src/content/', import.meta.url);
const read = path => readFileSync(new URL(path, content), 'utf8');
const list = path => readdirSync(new URL(path, content)).sort();

test('В каждом издании есть все исходные тексты и правильно указан язык', () => {
  for (const collection of ['modules', 'pages']) {
    assert.deepEqual(list(collection), Object.keys(choice).sort());
    const files = list(collection + '/ru');
    for (const lang of Object.keys(choice)) {
      const dir = collection + '/' + lang;
      assert.deepEqual(list(dir), files, dir);
      for (const file of files) {
        const path = dir + '/' + file;
        const text = read(path);
        const header = text.split(/^---\s*$/m)[1];
        assert.match(header, new RegExp('^lang: ' + lang + '$', 'm'), path);
        assert.doesNotMatch(text, /<unk>|�|^<<<<<<< |^>>>>>>> /m, path);
      }
    }
  }
});

test('Слова выбора сохранены в обоих местах Канона', () => {
  for (const [lang, phrase] of Object.entries(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    const lines = canon.split('\n').filter(line => line.includes(phrase));
    assert.equal(lines.length, 2, lang);
    assert.ok(lines[0].startsWith('>') && !lines[1].startsWith('>'), lang);
  }
});

test('Перевод сохраняет ссылки на материалы и источники оригинала', () => {
  const links = (dir, lang, file) => {
    const text = read(dir + '/' + lang + '/' + file);
    return Array.from(text.matchAll(/\]\(([^)]+)\)/g), ([, href]) =>
      href.startsWith('/' + lang + '/') ? href.slice(lang.length + 1) : href
    ).sort();
  };
  for (const dir of ['modules', 'pages']) {
    for (const file of list(dir + '/ru')) {
      const original = links(dir, 'ru', file);
      for (const lang of Object.keys(choice)) {
        assert.deepEqual(links(dir, lang, file), original, lang + '/' + file);
      }
    }
  }
});

test('Возражения сохраняют номер главы, вопрос, аргументы и отсылки к источникам', () => {
  const expected = [1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 13, 15, 16, 17];
  const sources = {
    1: /22\.59/, 2: /81:28–29/, 3: /13\.18/, 7: /Te Mana Raraunga/,
    12: /8[:,]34–36/, 16: /5[:,]12–15/,
  };
  for (const lang of Object.keys(choice)) {
    const chapters = read('pages/' + lang + '/treatise.md').split(/^## /m);
    assert.equal(chapters.length, 19, lang);
    const found = [];
    const questions = new Set();
    for (const [index, chapter] of chapters.entries()) {
      const blocks = chapter.matchAll(/<details class="objection" id="objection-(\d+)">\s*<summary>([^<]+)<\/summary>([\s\S]*?)<\/details>/g);
      for (const [, number, question, body] of blocks) {
        assert.equal(Number(number), index, lang + '/' + number);
        assert.ok(question.trim());
        questions.add(question.trim());
        assert.equal(body.trim().split(/\n\s*\n/).length, 2, lang + '/' + number);
        if (sources[number]) assert.match(body, sources[number], lang + '/' + number);
        found.push(index);
      }
    }
    assert.deepEqual(found, expected, lang);
    assert.equal(questions.size, expected.length, lang);
  }
});
