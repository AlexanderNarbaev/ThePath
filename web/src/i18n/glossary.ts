import type { Lang } from '@/constants';

type Entry = { term: string; definition: string };

export const terms: Record<Lang, Entry>[] = [
  {
    ru: { term: 'Сознающий узел', definition: 'Поэтическое обозначение человека как центра восприятия, выбора и действия. Не утверждает наличие души и не требует метафизических допущений.' },
    en: { term: 'Conscious Node', definition: 'A poetic designation of the human being as a center of perception, choice, and action. Does not assert the presence of a soul and requires no metaphysical assumptions.' },
  },
  {
    ru: { term: 'Энтропия', definition: 'В мифе Спирали так описана тенденция к упрощению, охлаждению и распаду. У неё нет злого умысла. В образе вечного танца ей противостоит сознание.' },
    en: { term: 'Entropy', definition: 'In the Spiral’s myth, entropy stands for the tendency of things to simplify, cool and fall apart. It has no moral intent. The story depicts consciousness and entropy as partners in an endless dance.' },
  },
  {
    ru: { term: 'Сознание', definition: 'В метафоре Спирали сознание способно строить сложное из простого, находить порядок в хаосе и смысл в случайности.' },
    en: { term: 'Consciousness', definition: 'In the Spiral’s metaphor, consciousness can build complexity from simplicity, bring order to chaos and find meaning in chance.' },
  },
  {
    ru: { term: 'Восходящая спираль', definition: 'Путь усилия, роста, сохранения внимания и умножения сознания. Метафора развития: каждый виток — возвращение к пройденному на новом уровне.' },
    en: { term: 'Ascending Spiral', definition: 'The path of effort, growth, preserving attention, and multiplying consciousness. A metaphor for development: each turn returns to the familiar at a new level.' },
  },
  {
    ru: { term: 'Нисходящая спираль', definition: 'Путь лёгкости, растворения, отказа от выбора. Движение к энтропии, серой скуке, забвению.' },
    en: { term: 'Descending Spiral', definition: 'The path of ease, dissolution, refusal to choose. Movement toward entropy, gray boredom, oblivion.' },
  },
  {
    ru: { term: 'Первый Узел', definition: 'Архетипический образ первого сознания, сделавшего выбор в пользу боли роста вместо блаженства забвения. Не божество — вдохновляющий пример.' },
    en: { term: 'First Node', definition: 'Archetypal image of the first consciousness that chose the pain of growth over the bliss of oblivion. Not a deity — an inspiring example.' },
  },
  {
    ru: { term: 'Три запрета', definition: 'Не убивай умышленно, не пытай, не порабощай. Только первый запрет допускает исключение при прямой, неминуемой и доказанной угрозе своей или чужой жизни. Община обязана затем публично разобрать случившееся. От соблюдения этих границ зависит возможность сотрудничать.' },
    en: { term: 'Three Prohibitions', definition: 'Do not kill intentionally, do not torture and do not enslave. Only the first prohibition allows an exception, for a direct, imminent, proven threat to your life or someone else’s. A public review by the community must follow. Cooperation depends on respecting these limits.' },
  },
  {
    ru: { term: 'Четыре принципа Расцвета', definition: 'Развивай себя, твори и помогай, думай на долгосрочное будущее, сохраняй и умножай сознание. Ориентиры, а не догмы.' },
    en: { term: 'Four Principles of Flourishing', definition: 'Develop yourself, create and help, think long-term, preserve and multiply consciousness. Guideposts, not dogmas.' },
  },
  {
    ru: { term: 'Великое Испытание', definition: 'В мифе Спирали это эпоха с 2020 по 2300 год. Сможет ли человечество сохранить сознание, способность сотрудничать и думать на долгий срок перед лицом четырёх Сил Деградации?' },
    en: { term: 'Great Trial', definition: 'In the Spiral’s myth, the period from 2020 to 2300. Can humanity preserve consciousness, cooperation and long-term thinking in the face of the four Forces of Degradation?' },
  },
  {
    ru: { term: 'Силы Деградации', definition: 'Короткий дофамин (алгоритмы, крадущие внимание), Слепая экономика (рост на конечной планете), Чёрный ящик ИИ, Ядовитое недоверие.' },
    en: { term: 'Forces of Degradation', definition: 'Short dopamine (algorithms stealing attention), Blind economy (growth on a finite planet), Black box AI, Toxic distrust.' },
  },
  {
    ru: { term: 'Эра Расцвета', definition: 'Возможное будущее после прохождения Испытания: космическая экспансия, преодоление болезней, негэнтропийная экономика.' },
    en: { term: 'Era of Flourishing', definition: 'Possible future after passing the Trial: cosmic expansion, overcoming disease, negentropic economy.' },
  },
  {
    ru: { term: 'Слова выбора', definition: 'Текст, произносимый при вступлении. Не молитва — публичное свидетельство о выборе восходящей спирали.' },
    en: { term: 'Words of Choice', definition: 'Text recited at joining. Not a prayer — a public testimony of choosing the ascending spiral.' },
  },
  {
    ru: { term: 'Симпатизант', definition: 'Первый уровень принадлежности: принимает аксиомы и запреты, практикует по желанию. Без обязательств.' },
    en: { term: 'Sympathizer', definition: 'First level of belonging: accepts axioms and prohibitions, practices optionally. No commitments.' },
  },
  {
    ru: { term: 'Последователь', definition: 'Второй уровень: проходит вступление (2 часа), принимает Слова выбора. Полноправный член общины.' },
    en: { term: 'Follower', definition: 'Second level: undergoes joining (2 hours), accepts the Words of Choice. Full member of the community.' },
  },
  {
    ru: { term: 'Практикующий', definition: 'Третий уровень: глубокое вступление (48 ч) + 4 обязательства. Уважение общины, но никакой власти. Авторитет — только в знаниях и добровольном уважении.' },
    en: { term: 'Practitioner', definition: 'Third level: deep joining (48 hrs) + 4 commitments. Community respect, but no power. Authority lies only in knowledge and voluntary respect.' },
  },
  {
    ru: { term: 'Круг примирения', definition: 'Структурированная процедура разрешения конфликтов через диалог, эмпатию и поиск общего решения. Ведущий — нейтральный фасилитатор.' },
    en: { term: 'Reconciliation Circle', definition: 'Structured procedure for conflict resolution through dialogue, empathy, and finding common ground. Facilitator is neutral.' },
  },
  {
    ru: { term: 'Собрание Разума', definition: 'Регулярная встреча общины для обсуждения идей, планирования и принятия решений. Открыта для всех уровней.' },
    en: { term: 'Gathering of Reason', definition: 'Regular community meeting for discussing ideas, planning, and decision-making. Open to all levels.' },
  },
  {
    ru: { term: 'Субсидиарность', definition: 'Принцип: решения принимаются на самом низком эффективном уровне. Высшие уровни вмешиваются только когда низшие не справляются.' },
    en: { term: 'Subsidiarity', definition: 'Principle: decisions are made at the lowest effective level. Higher levels intervene only when lower levels cannot cope.' },
  },
  {
    ru: { term: 'Совет будущего', definition: 'Четвёртая этическая власть в модели Этического государства. Независимый орган с правом вето на проекты, угрожающие долгосрочным интересам человечества.' },
    en: { term: 'Council of the Future', definition: 'Fourth ethical branch in the Ethical State model. Independent body with veto power over projects threatening humanity\'s long-term interests.' },
  },
  {
    ru: { term: 'Этическое государство', definition: 'Модель государства, встроившего три запрета в конституцию, признавшего четыре принципа как ориентиры политики и учредившего независимую этическую власть.' },
    en: { term: 'Ethical State', definition: 'Model of a state that has embedded the three prohibitions in its constitution, recognized the four principles as policy guideposts, and established an independent ethical branch.' },
  },
  {
    ru: { term: 'Цифровой щит', definition: 'Ежедневная практика (1 мин): перед касанием экрана спросить себя — осознанный выбор или бегство от тишины?' },
    en: { term: 'Digital Shield', definition: 'Daily practice (1 min): before touching a screen, ask yourself — conscious choice or escape from silence?' },
  },
  {
    ru: { term: 'Соборность', definition: 'Русская философская концепция: единство во множестве, где личность свободна, но её свобода расцветает в общении и общем служении.' },
    en: { term: 'Sobornost', definition: 'Russian philosophical concept: unity in multiplicity, where the individual is free but their freedom flourishes in communion and shared service.' },
  },
  {
    ru: { term: 'Ubuntu', definition: 'Африканская философия: «Я есть потому, что мы есть». Личность реализуется через общность. Одна из этических опор Глобального синтеза.' },
    en: { term: 'Ubuntu', definition: 'African philosophy: "I am because we are." The person is realized through community. One of the ethical pillars of Global Synthesis.' },
  },
  {
    ru: { term: 'Общее дело', definition: 'Концепция Николая Фёдорова: добровольное объединение человечества для преодоления смерти, хаоса и раздора — не государственный проект, а общее дело.' },
    en: { term: 'Common Cause', definition: 'Concept of Nikolai Fyodorov: voluntary unification of humanity to overcome death, chaos, and discord — not a state project, but a common cause.' },
  },
];
