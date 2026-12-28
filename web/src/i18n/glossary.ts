import type { Lang } from '@/constants';

type Entry = { term: string; definition: string };

export const terms: Record<Lang, Entry>[] = [
  {
    ru: { term: 'Сознающий узел', definition: 'Поэтическое обозначение человека как центра восприятия, выбора и действия. Не утверждает наличие души и не требует метафизических допущений.' },
    en: { term: 'Conscious Node', definition: 'A poetic designation of the human being as a center of perception, choice, and action. Does not assert the presence of a soul and requires no metaphysical assumptions.' },
    es: { term: 'Nodo consciente', definition: 'Nombre poético que la Espiral da a cada persona por su capacidad de percibir, elegir y actuar. No presupone que exista o deje de existir el alma ni requiere una postura metafísica.' },
  },
  {
    ru: { term: 'Энтропия', definition: 'В мифе Спирали так описана тенденция к упрощению, охлаждению и распаду. У неё нет злого умысла. В образе вечного танца ей противостоит сознание.' },
    en: { term: 'Entropy', definition: 'In the Spiral’s myth, entropy stands for the tendency of things to simplify, cool and fall apart. It has no moral intent. The story depicts consciousness and entropy as partners in an endless dance.' },
    es: { term: 'Entropía', definition: 'En el relato de la Espiral, la entropía representa la tendencia de las cosas a enfriarse, simplificarse y deshacerse. Carece de intención moral. La imagen de una danza con la conciencia pertenece al mito.' },
  },
  {
    ru: { term: 'Сознание', definition: 'В метафоре Спирали сознание способно строить сложное из простого, находить порядок в хаосе и смысл в случайности.' },
    en: { term: 'Consciousness', definition: 'In the Spiral’s metaphor, consciousness can build complexity from simplicity, bring order to chaos and find meaning in chance.' },
    es: { term: 'Conciencia', definition: 'En la metáfora de la Espiral, es la capacidad de crear algo complejo a partir de elementos sencillos, poner orden en el caos y encontrar sentido en el azar.' },
  },
  {
    ru: { term: 'Восходящая спираль', definition: 'Путь усилия, роста, сохранения внимания и умножения сознания. Метафора развития: каждый виток — возвращение к пройденному на новом уровне.' },
    en: { term: 'Ascending Spiral', definition: 'The path of effort, growth, preserving attention, and multiplying consciousness. A metaphor for development: each turn returns to the familiar at a new level.' },
    es: { term: 'Espiral ascendente', definition: 'Camino que exige esfuerzo para crecer, cuidar la atención y ampliar la conciencia. En cada vuelta regresas a algo conocido y lo ves desde otra altura.' },
  },
  {
    ru: { term: 'Нисходящая спираль', definition: 'Путь лёгкости, растворения, отказа от выбора. Движение к энтропии, серой скуке, забвению.' },
    en: { term: 'Descending Spiral', definition: 'The path of ease, dissolution, refusal to choose. Movement toward entropy, gray boredom, oblivion.' },
    es: { term: 'Espiral descendente', definition: 'Camino de quien se deja llevar por lo fácil y renuncia a elegir. En el relato de la Espiral conduce al desgaste, el tedio y el olvido.' },
  },
  {
    ru: { term: 'Первый Узел', definition: 'Архетипический образ первого сознания, сделавшего выбор в пользу боли роста вместо блаженства забвения. Не божество — вдохновляющий пример.' },
    en: { term: 'First Node', definition: 'Archetypal image of the first consciousness that chose the pain of growth over the bliss of oblivion. Not a deity — an inspiring example.' },
    es: { term: 'Primer Nodo', definition: 'Figura mítica de la primera conciencia que eligió el dolor de crecer frente al placer del olvido. La Espiral la presenta como un ejemplo, sin atribuirle carácter divino.' },
  },
  {
    ru: { term: 'Три запрета', definition: 'Не убивай умышленно, не пытай, не порабощай. Только первый запрет допускает исключение при прямой, неминуемой и доказанной угрозе своей или чужой жизни. Община обязана затем публично разобрать случившееся. От соблюдения этих границ зависит возможность сотрудничать.' },
    en: { term: 'Three Prohibitions', definition: 'Do not kill intentionally, do not torture and do not enslave. Only the first prohibition allows an exception, for a direct, imminent, proven threat to your life or someone else’s. A public review by the community must follow. Cooperation depends on respecting these limits.' },
    es: { term: 'Tres prohibiciones', definition: 'No mates de forma intencionada, no tortures y no esclavices. Solo la primera admite una excepción ante una amenaza directa, inminente y demostrada contra tu vida o la de otra persona. Después, la comunidad debe examinar el caso en público. Para la Espiral, de estos límites depende la cooperación.' },
  },
  {
    ru: { term: 'Четыре принципа Расцвета', definition: 'Развивай себя, твори и помогай, думай на долгосрочное будущее, сохраняй и умножай сознание. Ориентиры, а не догмы.' },
    en: { term: 'Four Principles of Flourishing', definition: 'Develop yourself, create and help, think long-term, preserve and multiply consciousness. Guideposts, not dogmas.' },
    es: { term: 'Cuatro principios del florecimiento', definition: 'Cultiva tus capacidades, crea y ayuda, piensa a largo plazo, preserva y amplía la conciencia. Estos principios orientan tus decisiones y dejan margen para tu propio criterio.' },
  },
  {
    ru: { term: 'Великое Испытание', definition: 'В мифе Спирали это эпоха с 2020 по 2300 год. Сможет ли человечество сохранить сознание, способность сотрудничать и думать на долгий срок перед лицом четырёх Сил Деградации?' },
    en: { term: 'Great Trial', definition: 'In the Spiral’s myth, the period from 2020 to 2300. Can humanity preserve consciousness, cooperation and long-term thinking in the face of the four Forces of Degradation?' },
    es: { term: 'Gran Prueba', definition: 'En el relato de la Espiral, periodo que va de 2020 a 2300. ¿Podrá la humanidad preservar la conciencia, seguir cooperando y pensar a largo plazo frente a las cuatro fuerzas de degradación?' },
  },
  {
    ru: { term: 'Силы Деградации', definition: 'Короткий дофамин (алгоритмы, крадущие внимание), Слепая экономика (рост на конечной планете), Чёрный ящик ИИ, Ядовитое недоверие.' },
    en: { term: 'Forces of Degradation', definition: 'Short dopamine (algorithms stealing attention), Blind economy (growth on a finite planet), Black box AI, Toxic distrust.' },
    es: { term: 'Fuerzas de degradación', definition: 'El mito agrupa cuatro peligros bajo este nombre. Los algoritmos captan la atención con recompensas inmediatas. La economía persigue un crecimiento sin fin en un planeta finito. La inteligencia artificial se convierte en una caja negra y la desconfianza envenena las relaciones.' },
  },
  {
    ru: { term: 'Эра Расцвета', definition: 'Возможное будущее после прохождения Испытания: космическая экспансия, преодоление болезней, негэнтропийная экономика.' },
    en: { term: 'Era of Flourishing', definition: 'Possible future after passing the Trial: cosmic expansion, overcoming disease, negentropic economy.' },
    es: { term: 'Era de Florecimiento', definition: 'Futuro posible tras superar la Gran Prueba. La humanidad se expande por el espacio, vence las enfermedades y desarrolla una economía basada en la idea de neguentropía.' },
  },
  {
    ru: { term: 'Слова выбора', definition: 'Текст, произносимый при вступлении. Не молитва — публичное свидетельство о выборе восходящей спирали.' },
    en: { term: 'Words of Choice', definition: 'Text recited at joining. Not a prayer — a public testimony of choosing the ascending spiral.' },
    es: { term: 'Palabras de elección', definition: 'Declaración pública que se pronuncia al ingresar en la comunidad para expresar la decisión de seguir la espiral ascendente. No tiene carácter religioso.' },
  },
  {
    ru: { term: 'Симпатизант', definition: 'Первый уровень принадлежности: принимает аксиомы и запреты, практикует по желанию. Без обязательств.' },
    en: { term: 'Sympathizer', definition: 'First level of belonging: accepts axioms and prohibitions, practices optionally. No commitments.' },
    es: { term: 'Simpatizante', definition: 'Primer nivel de participación. Quien lo elige acepta los axiomas y las prohibiciones. Puede hacer las prácticas cuando quiera, sin asumir compromisos.' },
  },
  {
    ru: { term: 'Последователь', definition: 'Второй уровень: проходит вступление (2 часа), принимает Слова выбора. Полноправный член общины.' },
    en: { term: 'Follower', definition: 'Second level: undergoes joining (2 hours), accepts the Words of Choice. Full member of the community.' },
    es: { term: 'Seguidor', definition: 'Segundo nivel. Tras un encuentro de ingreso de dos horas y la aceptación de las Palabras de elección, la persona pasa a ser miembro de pleno derecho.' },
  },
  {
    ru: { term: 'Практикующий', definition: 'Третий уровень: глубокое вступление (48 ч) + 4 обязательства. Уважение общины, но никакой власти. Авторитет — только в знаниях и добровольном уважении.' },
    en: { term: 'Practitioner', definition: 'Third level: deep joining (48 hrs) + 4 commitments. Community respect, but no power. Authority lies only in knowledge and voluntary respect.' },
    es: { term: 'Practicante', definition: 'Tercer nivel. Requiere un encuentro de ingreso de 48 horas y cuatro compromisos. No otorga poder. La autoridad de quien practica depende de sus conocimientos y del respeto que le concedan los demás.' },
  },
  {
    ru: { term: 'Круг примирения', definition: 'Структурированная процедура разрешения конфликтов через диалог, эмпатию и поиск общего решения. Ведущий — нейтральный фасилитатор.' },
    en: { term: 'Reconciliation Circle', definition: 'Structured procedure for conflict resolution through dialogue, empathy, and finding common ground. Facilitator is neutral.' },
    es: { term: 'Círculo de reconciliación', definition: 'Procedimiento para resolver conflictos mediante el diálogo y la empatía. Una persona neutral guía la conversación para que las partes encuentren una solución en común.' },
  },
  {
    ru: { term: 'Собрание Разума', definition: 'Регулярная встреча общины для обсуждения идей, планирования и принятия решений. Открыта для всех уровней.' },
    en: { term: 'Gathering of Reason', definition: 'Regular community meeting for discussing ideas, planning, and decision-making. Open to all levels.' },
    es: { term: 'Asamblea de la Razón', definition: 'Reunión periódica en la que la comunidad debate ideas, hace planes y toma decisiones. Pueden participar personas de todos los niveles.' },
  },
  {
    ru: { term: 'Субсидиарность', definition: 'Принцип: решения принимаются на самом низком эффективном уровне. Высшие уровни вмешиваются только когда низшие не справляются.' },
    en: { term: 'Subsidiarity', definition: 'Principle: decisions are made at the lowest effective level. Higher levels intervene only when lower levels cannot cope.' },
    es: { term: 'Subsidiariedad', definition: 'Las decisiones se toman en el nivel más cercano a las personas afectadas que pueda resolver el asunto. Los niveles superiores solo intervienen cuando hace falta.' },
  },
  {
    ru: { term: 'Совет будущего', definition: 'Четвёртая этическая власть в модели Этического государства. Независимый орган с правом вето на проекты, угрожающие долгосрочным интересам человечества.' },
    en: { term: 'Council of the Future', definition: 'Fourth ethical branch in the Ethical State model. Independent body with veto power over projects threatening humanity\'s long-term interests.' },
    es: { term: 'Consejo del Futuro', definition: 'Órgano independiente que ejerce el cuarto poder, el ético, en el modelo de Estado ético. Puede vetar proyectos que amenacen los intereses de la humanidad a largo plazo.' },
  },
  {
    ru: { term: 'Этическое государство', definition: 'Модель государства, встроившего три запрета в конституцию, признавшего четыре принципа как ориентиры политики и учредившего независимую этическую власть.' },
    en: { term: 'Ethical State', definition: 'Model of a state that has embedded the three prohibitions in its constitution, recognized the four principles as policy guideposts, and established an independent ethical branch.' },
    es: { term: 'Estado ético', definition: 'Modelo de Estado que incorpora las tres prohibiciones a su constitución, orienta sus políticas según los cuatro principios y establece un poder ético independiente.' },
  },
  {
    ru: { term: 'Цифровой щит', definition: 'Ежедневная практика (1 мин): перед касанием экрана спросить себя — осознанный выбор или бегство от тишины?' },
    en: { term: 'Digital Shield', definition: 'Daily practice (1 min): before touching a screen, ask yourself — conscious choice or escape from silence?' },
    es: { term: 'Escudo digital', definition: 'Práctica diaria de un minuto. Antes de tocar una pantalla, pregúntate «¿Lo elijo conscientemente o estoy huyendo del silencio?».' },
  },
  {
    ru: { term: 'Соборность', definition: 'Русская философская концепция: единство во множестве, где личность свободна, но её свобода расцветает в общении и общем служении.' },
    en: { term: 'Sobornost', definition: 'Russian philosophical concept: unity in multiplicity, where the individual is free but their freedom flourishes in communion and shared service.' },
    es: { term: 'Sobornost', definition: 'Concepto de la filosofía rusa que expresa la unidad en la diversidad. Cada persona es libre, y esa libertad crece en la relación con los demás y en el servicio compartido.' },
  },
  {
    ru: { term: 'Ubuntu', definition: 'Африканская философия: «Я есть потому, что мы есть». Личность реализуется через общность. Одна из этических опор Глобального синтеза.' },
    en: { term: 'Ubuntu', definition: 'African philosophy: "I am because we are." The person is realized through community. One of the ethical pillars of Global Synthesis.' },
    es: { term: 'Ubuntu', definition: 'Filosofía africana que suele expresarse con la frase «Soy porque somos». Cada persona se realiza en comunidad. Es uno de los fundamentos éticos de la síntesis global.' },
  },
  {
    ru: { term: 'Общее дело', definition: 'Концепция Николая Фёдорова: добровольное объединение человечества для преодоления смерти, хаоса и раздора — не государственный проект, а общее дело.' },
    en: { term: 'Common Cause', definition: 'Concept of Nikolai Fyodorov: voluntary unification of humanity to overcome death, chaos, and discord — not a state project, but a common cause.' },
    es: { term: 'Causa común', definition: 'Propuesta de Nikolái Fiódorov de unir voluntariamente a la humanidad para superar la muerte, el caos y la discordia. La iniciativa corresponde a las personas, sin que el Estado la imponga.' },
  },
];
