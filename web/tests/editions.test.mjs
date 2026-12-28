import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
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

// SHA-256 полных файлов из 8bbb00e до добавления раздела «Как применять Канон».
const protectedText = {
  ru: '73decdf3c5ebe51be10b3b3f2178158a981dc1501cc91a678b636d235181a402',
  en: '02888d513589831b8d4d2fd10b93feadefa8e2ebdd6f523ea4fd9c6df1903948',
  es: '9169f538fcf1c364396f53002871abd6acdb4e2861742b210bc85ffad9183178',
  de: 'b6f915120a4a7580934f1f1e37ace4744ab91fd0dcf9b13930211b03cbb62167',
  fr: '173db121a8894184a3aa0932aefad1121be77440a758d767f405010032540dcd',
  pt: '84d3104d6d65f382ab4eb0aae8eeb21a63b9b727b5d124d4c5317e4eb3c9023e',
  ar: '474590ef0e9c61775f9fd93e5fd9d48ca4c6ad15ffbacdd9f4bf32a691827af0',
  zh: '5dc86282936646cd009cfe8574a594949e1275200ff979511fa677f2e794cdd0',
  hi: 'b4f4bdf815074c603a90b90d9243b1c30252290da554636768cde10323eab394',
};

test('До раздела о применении каждый Канон сохранён побайтно', () => {
  for (const lang of Object.keys(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    const parts = canon.split('\n\n<span id="canon-reading"');
    assert.equal(parts.length, 2, lang);
    assert.equal(createHash('sha256').update(parts[0]).digest('hex'), protectedText[lang], lang);
  }
});

test('Десять пояснений связаны с нужными главами и процедурами', () => {
  const targets = {
    choice: 2, limits: 4, life: '2-ethics', growth: 1, join: '3-practices',
    voice: 8, judgment: '5-conflicts', report: 11, future: 9, state: 17,
  };
  for (const lang of Object.keys(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    const chapters = read('pages/' + lang + '/treatise.md').split(/^## /m);
    const sections = canon.split(/^<span id="canon-/m).slice(1);
    assert.deepEqual(sections.map(s => s.split('"')[0]), ['reading', ...Object.keys(targets)], lang);
    const notes = {};
    for (const section of sections.slice(1)) {
      const key = section.split('"')[0];
      const target = targets[key];
      const path = typeof target === 'number' ? 'treatise/#objection-' + target : 'modules/' + target + '/';
      assert.match(section, /^### .+/m, lang + '/' + key);
      assert.ok(section.includes('](/' + lang + '/' + path + ')'), lang + '/' + key);
      notes[key] = section;
    }
    for (const key of ['growth', 'choice', 'limits', 'report', 'state']) {
      const link = '](/' + lang + '/modules/0-canon/#canon-' + key + ')';
      assert.ok(chapters[targets[key]].includes(link), lang + '/' + key);
    }
    assert.match(notes.join, /\b48\b/, lang);
    const proposal = /\b10\s*(?:[%٪]|Prozent)/;
    assert.match(notes.state, proposal, lang);
    assert.match(read('modules/' + lang + '/13-platform.md'), proposal, lang);
  }
});

test('Горизонт оценки указан в годах, а в проекте проверки ИИ он обязателен', () => {
  // Одно число 100 встречается также в суммах паёв, процентах и диапазонах.
  const horizon = {
    ru: /100\s+лет/, en: /100\s+years/, es: /100\s+años/,
    de: /100\s+Jahre/, fr: /100\s+(?:ans|prochaines années)/,
    pt: /100\s+anos/, ar: /100\s+سنة/, zh: /100\s*年/, hi: /100\s+(?:साल|वर्षों)/,
  };
  for (const lang of Object.keys(choice)) {
    const module = name => read('modules/' + lang + '/' + name + '.md');
    const future = module('0-canon').split('id="canon-future"')[1].split('id="canon-state"')[0];
    assert.match(future, horizon[lang], lang);
    const checklist = module('6-technology').split('\n').filter(s => /^\| (?:1|9) \|/.test(s));
    const first = checklist.findLast(s => s.startsWith('| 1 |'));
    const ninth = checklist.findLast(s => s.startsWith('| 9 |'));
    assert.match(ninth, horizon[lang], lang);
    assert.equal(ninth.split('|').at(-2).trim(), first.split('|').at(-2).trim(), lang);
    for (const file of ['7-economy', '13-platform', '14-production']) {
      assert.match(module(file), horizon[lang], lang + '/' + file);
    }
  }
});
