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

function section(text, name) {
  const start = '<span id="canon-' + name + '"';
  const blocks = text.split(start);
  assert.equal(blocks.length, 2, name);
  return blocks[1].split('<span id="canon-')[0];
}

test('Слова выбора завершают раздел 4 и приведены один раз', () => {
  for (const [lang, phrase] of Object.entries(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    const promise = section(canon, 'words').split('\n').filter(line => line.startsWith('>'));
    assert.equal(promise.length, 7, lang);
    assert.ok(promise.at(-1).includes(phrase), lang);
    assert.equal(canon.split(phrase).length, 2, lang);
    assert.ok(promise.slice(0, -1).every(line => line.endsWith('\\')), lang);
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

// Снимки из коммита 63d5dda до объединения основного текста и дополнений.
const archive = {
  ru: '7b762a5373af83df6bbdd7ecacc07cbe2384424f7d01fd607a3e0f048710bc71',
  en: '8283876519c43c27edd1d219dbe6a94523e91f6fb070d011806ac30e33e61f36',
  es: '283908e41f8df47b19f1a3c0af0e920c5b50552aa328161c185af448eba41a6c',
  de: 'd280abe3b03cce5fada38cb276a89c1d0e169678be7cf595608b9ef0e4aed651',
  fr: '788b0d7d2893776734f31c0346c43f58410368a7c957f90ba18f1c89e2c37771',
  pt: 'f582555f41bd2209bce236375c4fc33a51bff0a23efba46d04518fb7298c3ee5',
  ar: '8a8dc8eb4629e5fb86a23295e58af907fcbbcb1b8b1f189f32b302ae62f91325',
  zh: '752cc590407a56a5a50b833ff7e02fb697dfa4a5a6bdf0327d5a153635db3b33',
  hi: 'b51f201edc85e4abaf3ba7032d5f82d5dbee2810bf5f9e3b4400556de766ecc6',
  Module_0: '9d1b1ba7743a3506a5d477b078542021f0657efb3daa1993640ceb8842d10954',
};

test('В архиве полностью сохранены прежние тексты Канона 2.1', () => {
  for (const [name, hash] of Object.entries(archive)) {
    const original = read('../../../docs/Archive/canon-2.1/' + name + '.md');
    assert.equal(createHash('sha256').update(original).digest('hex'), hash, name);
  }
});

test('Канон 3.0 в документации совпадает с русской веб-редакцией', () => {
  const canon = read('modules/ru/0-canon.md').split('---\n').slice(2).join('---\n').trim()
    .replaceAll('/ru/treatise/', '../web/src/content/pages/ru/treatise.md')
    .replace(/\/ru\/modules\/(\d+)-[a-z-]+\//g, 'Module_$1.md');
  assert.equal(read('../../../docs/Module_0.md').split('\n').slice(2).join('\n').trim(), canon);
});

const sections = [
  'reading', 'choice', 'limits', 'life', 'torture', 'slavery', 'duties', 'report',
  'judgment', 'growth', 'develop', 'help', 'future', 'awareness', 'words', 'join',
  'voice', 'practice', 'myth', 'state', 'majority', 'sentence', 'questions', 'access',
  'doubt', 'care',
];

test('Введение, десять разделов и одинаковые адреса правил во всех изданиях', () => {
  const chapters = ['reading', 'choice', 'limits', 'growth', 'words', 'join', 'practice', 'myth', 'state', 'sentence', 'questions'];
  for (const lang of Object.keys(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    assert.match(canon, /^version: "3\.0"$/m, lang);
    const headings = [...canon.matchAll(/^<span id="canon-([a-z]+)" aria-hidden="true"><\/span>\n\n(##+ )(.+)$/gm)];
    assert.equal((canon.match(/^#+ /gm) || []).length, sections.length, lang);
    assert.deepEqual(headings.map(m => m[1]), sections, lang);
    assert.deepEqual(headings.filter(m => m[2] === '## ').map(m => m[1]), chapters, lang);
    assert.equal(new Set(headings.map(m => m[3])).size, sections.length, lang);
    assert.equal((section(canon, 'join').match(/^\|/gm) || []).length, 5, lang);
    assert.match(section(canon, 'join'), /\b48\b/, lang);
    assert.match(section(canon, 'myth'), /2020[^\n]*2300/, lang);
    const proposal = /\b10\s*(?:[%٪]|Prozent)/;
    assert.match(section(canon, 'majority'), proposal, lang);
    assert.match(read('modules/' + lang + '/13-platform.md'), proposal, lang);
  }
});

test('Связи между нормами Канона, возражениями и процедурами', () => {
  const targets = {
    choice: 2, limits: 4, life: '2-ethics', awareness: 1, join: '3-practices',
    voice: 8, judgment: '5-conflicts', report: 11, future: 9, majority: 17,
  };
  for (const lang of Object.keys(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    const chapters = read('pages/' + lang + '/treatise.md').split(/^## /m);
    for (const [key, target] of Object.entries(targets)) {
      const path = typeof target === 'number' ? 'treatise/#objection-' + target : 'modules/' + target + '/';
      assert.ok(section(canon, key).includes('](/' + lang + '/' + path + ')'), lang + '/' + key);
    }
    for (const [key, n] of Object.entries({ growth: 1, choice: 2, limits: 4, report: 11, state: 17 })) {
      const link = '](/' + lang + '/modules/0-canon/#canon-' + key + ')';
      assert.ok(chapters[n].includes(link), lang + '/' + key);
    }
    assert.ok(read('modules/' + lang + '/3-practices.md').includes('/modules/0-canon/#canon-practice'), lang);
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
    const future = section(module('0-canon'), 'future');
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

test('Переводы сохраняют условия обещания и числа в соответствующих абзацах', () => {
  const intent = {
    ru: /умышленно/, en: /intentionally/, es: /intencionadamente/,
    de: /vorsätzlich/, fr: /intentionnellement/, pt: /intencionalmente/,
    ar: /عمد/, zh: /故意/, hi: /जानबूझ/,
  };
  const numbers = text => text.split(/\n\s*\n/).map(p => (p.match(/\d+/gu) ?? []).sort());
  const ru = read('modules/ru/0-canon.md');
  for (const lang of Object.keys(choice)) {
    const canon = read('modules/' + lang + '/0-canon.md');
    assert.match(section(canon, 'words').split('\n').filter(s => s.startsWith('>'))[2], intent[lang], lang);
    for (const key of sections) {
      assert.deepEqual(numbers(section(canon, key)), numbers(section(ru, key)), lang + '/' + key);
    }
  }
});

test('У всех модулей и приложений общая редакция и действующие ссылки на Канон', () => {
  for (const lang of Object.keys(choice)) {
    const dir = 'modules/' + lang + '/';
    const canon = read(dir + '0-canon.md');
    const files = list(dir);
    assert.equal(files.length, 17);
    for (const file of files) {
      const source = read(dir + file);
      assert.match(source.split('---\n')[1], /^version: "3\.0"$/m, dir + file);
      if (file === '0-canon.md') continue;
      const links = [...source.matchAll(/\/modules\/0-canon\/#(canon-[a-z-]+)/g)];
      assert.ok(links.length, dir + file);
      for (const [, id] of links) assert.ok(canon.includes('id="' + id + '"'), dir + file + '#' + id);
    }
    const library = read(dir + '12-library.md');
    assert.equal(library.match(/^- /gm)?.length, 95, lang);
    const practices = read(dir + '3-practices.md');
    assert.equal(practices.match(/id="fast-schedule"/g)?.length, 1, lang);
    assert.ok(practices.includes('](#fast-schedule)'), lang);
  }
});

test('Документация и русские модули 1–14 совпадают с точностью до путей', () => {
  for (let n = 1; n <= 14; n++) {
    const file = list('modules/ru').find(f => f.startsWith(n + '-'));
    const source = read('modules/ru/' + file).split('---\n').slice(2).join('---\n').trim()
      .replaceAll('/ru/treatise/', '../web/src/content/pages/ru/treatise.md')
      .replace(/\/ru\/modules\/(\d+)-[a-z-]+\//g, 'Module_$1.md');
    const doc = read('../../../docs/Module_' + n + '.md').split('\n').slice(2).join('\n').trim();
    assert.equal(doc, source, file);
  }
});

test('Случаи из трактата ведут к условиям выбора и применимым процедурам', () => {
  for (const lang of Object.keys(choice)) {
    const chapters = read('pages/' + lang + '/treatise.md').split(/^## /m);
    const refs = {
      4: '0-canon/#canon-duties', 8: '0-canon/#canon-voice', 9: '0-canon/#canon-future',
      10: '0-canon/#canon-awareness', 11: '5-conflicts/', 14: '0-canon/#canon-access',
      16: '14-production/', 17: '13-platform/',
    };
    for (const [n, target] of Object.entries(refs)) {
      assert.ok(chapters[n].includes('](/' + lang + '/modules/' + target + ')'), lang + '/' + n);
    }
    assert.ok(chapters[9].includes('100'), lang);
  }
});
