import type { Lang } from '@/constants';

type Home = {
  illustration: string;
  intro: string;
  start: string;
  read: string;
  practice: string;
  guide: string;
  moments: [string, string, string][];
  play: string;
  pause: string;
  resume: string;
  reset: string;
  sound: string;
  noSound: string;
  finished: string;
  privacy: string;
  temporary: string;
  question: string;
  choices: [string, string, string][];
  all: string;
  appendix: string;
};

export const home: Record<Lang, Home> = {
  ru: {
    illustration: 'Путник смотрит на посёлок у озера. Тропа повторяет изгиб спирали вокруг солнца.',
    intro: 'Спираль Сознания',
    start: 'Попробовать за минуту',
    read: 'Читать Манифест',
    practice: 'Три минуты в день',
    guide: 'Выберите подходящий момент. Каждому упражнению отведите одну минуту. Можно обойтись без таймера.',
    moments: [
      [
        'Утро',
        'Что я хочу сделать сегодня?',
        'Выберите один поступок и привяжите его к тому, что уже есть в расписании. «По дороге с работы позвоню дедушке».',
      ],
      [
        'Перед экраном',
        'Зачем я открываю телефон?',
        'Назовите задачу и момент, когда она будет закончена. Если взяли телефон по привычке, отложите его на пять минут.',
      ],
      [
        'Вечер',
        'Что изменилось благодаря моему выбору?',
        'Вспомните один разговор. Когда вы слушали внимательно, а когда отвлеклись? Решите, что попробуете завтра.',
      ],
    ],
    play: 'Начать минуту',
    pause: 'Пауза',
    resume: 'Продолжить',
    reset: 'Сбросить',
    sound: 'Звук в конце',
    noSound: 'Не удалось воспроизвести сигнал.',
    finished: 'Минута прошла. Если закончили, отметьте упражнение в списке.',
    temporary: 'Ответы не сохраняются после перезагрузки.',
    privacy: 'Отметки хранятся в этом браузере.',
    question: 'Что вы хотите решить?',
    choices: [
      [
        '5-conflicts',
        'Как вернуться к разговору после ссоры?',
        'Разберитесь, согласны ли оба на встречу, и договоритесь, как исправить ущерб.',
      ],
      [
        '6-technology',
        'Кто отвечает за ошибку алгоритма?',
        'Проверьте, кто может объяснить решение и как добиться пересмотра.',
      ],
      [
        '8-politics',
        'Кто проверяет тех, кто принимает решения?',
        'Разберите, как оспорить решение совета и что делать при расколе.',
      ],
      [
        'community-guide',
        'Как провести первую встречу?',
        'Возьмите план на два часа и выберите одно общее дело.',
      ],
    ],
    all: 'Все модули и маршруты',
    appendix: 'Приложение',
  },
  en: {
    illustration: 'A walker overlooks a lakeside village. The path echoes the spiral around the sun.',
    intro: 'Spiral of Consciousness',
    start: 'Try a one-minute exercise',
    read: 'Read the Manifesto',
    practice: 'Three minutes a day',
    guide: 'Choose a moment that suits you. Each exercise takes one minute. The timer is optional.',
    moments: [
      [
        'Morning',
        'What would I like to do today?',
        'Pick one action and give it a place in your routine. “On my way home from work I’ll call Grandpa.”',
      ],
      [
        'At the screen',
        'Why am I reaching for my phone?',
        'Name the task and decide when you’ll be done. If you reached for the phone out of habit, put it aside for five minutes.',
      ],
      [
        'Evening',
        'What difference did my choice make?',
        'Think back to one conversation. When were you listening closely? When did your attention wander? Decide what you’ll try tomorrow.',
      ],
    ],
    play: 'Start a minute',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset',
    sound: 'Chime at the end',
    noSound: 'The chime couldn’t play.',
    finished: 'Time is up. If you’re done, check off the exercise below.',
    temporary: 'Answers clear when you reload the page.',
    privacy: 'Your check marks stay in this browser.',
    question: 'What are you trying to work out?',
    choices: [
      [
        '5-conflicts',
        'How do we talk again after an argument?',
        'Find out if both people want to meet and agree on how to repair the harm.',
      ],
      [
        '6-technology',
        'Who answers for an algorithm’s mistake?',
        'Check who can explain a decision and how to request a review.',
      ],
      [
        '8-politics',
        'Who holds decision-makers to account?',
        'See how to challenge a council decision and what to do when a group splits.',
      ],
      [
        'community-guide',
        'How do we hold a first meeting?',
        'Use a two-hour agenda to choose one thing to do together.',
      ],
    ],
    all: 'All modules and reading paths',
    appendix: 'Appendix',
  },
  es: {
    illustration:
      'Una persona contempla un pueblo junto al lago. El sendero repite la curva de la espiral alrededor del sol.',
    intro: 'La Espiral de la Conciencia',
    start: 'Prueba un ejercicio de un minuto',
    read: 'Lee el Manifiesto',
    practice: 'Tres minutos al día',
    guide:
      'Elige el momento que te convenga. Dedica un minuto a cada ejercicio. Puedes hacerlo sin temporizador.',
    moments: [
      [
        'Por la mañana',
        '¿Qué me gustaría hacer hoy?',
        'Elige una acción y busca un hueco en tu rutina. «Al salir del trabajo llamaré a mi abuelo».',
      ],
      [
        'Ante la pantalla',
        '¿Para qué necesito el teléfono?',
        'Di qué vas a hacer y cuándo habrás terminado. Si tomaste el teléfono por costumbre, déjalo a un lado cinco minutos.',
      ],
      [
        'Por la noche',
        '¿Qué cambió gracias a mi decisión?',
        'Recuerda una conversación. ¿Cuándo escuchaste con atención y en qué momento te distrajiste? Decide qué probarás mañana.',
      ],
    ],
    play: 'Iniciar un minuto',
    pause: 'Pausa',
    resume: 'Continuar',
    reset: 'Reiniciar',
    sound: 'Sonido al terminar',
    noSound: 'No se pudo reproducir el sonido.',
    finished: 'Pasó un minuto. Si terminaste, marca el ejercicio en la lista.',
    temporary: 'Las respuestas se borran al recargar la página.',
    privacy: 'Las marcas se guardan en este navegador.',
    question: '¿Qué te gustaría resolver?',
    choices: [
      [
        '5-conflicts',
        '¿Cómo hablar después de una discusión?',
        'Averigua si las dos personas quieren reunirse y busca un acuerdo para reparar el daño.',
      ],
      [
        '6-technology',
        '¿Quién responde por un error del algoritmo?',
        'Comprueba quién puede explicar una decisión y cómo pedir que se revise.',
      ],
      [
        '8-politics',
        '¿Quién pide cuentas a quienes deciden?',
        'Cómo cuestionar la decisión de un consejo y qué hacer si el grupo se divide.',
      ],
      [
        'community-guide',
        '¿Cómo organizar la primera reunión?',
        'Usa el plan de dos horas para elegir una tarea en común.',
      ],
    ],
    all: 'Todos los módulos y rutas',
    appendix: 'Apéndice',
  },
  fr: {
    illustration:
      'Un marcheur surplombe un village au bord du lac. Le chemin fait écho à la spirale autour du soleil.',
    intro: 'La Spirale de la conscience',
    start: 'Un exercice en une minute',
    read: 'Lire le manifeste',
    practice: 'Trois minutes par jour',
    guide:
      'Choisissez un moment qui vous convient. Chaque exercice dure une minute. La minuterie est facultative.',
    moments: [
      [
        'Matin',
        "Que voudrais-je faire aujourd'hui ?",
        'Associez une action à un moment de votre journée. « En rentrant du travail, j’appellerai mon grand-père. »',
      ],
      [
        'Devant un écran',
        'Pourquoi est-ce que je prends mon téléphone ?',
        'Précisez ce que vous voulez faire et à quel moment vous aurez fini. Si vous avez pris votre téléphone par habitude, posez-le pendant cinq minutes.',
      ],
      [
        'Soir',
        'Qu’est-ce que mon choix a changé ?',
        'Repensez à une conversation. Quand avez-vous écouté avec attention ? Quand avez-vous eu l’esprit ailleurs ? Choisissez ce que vous essaierez demain.',
      ],
    ],
    play: 'Lancer le minuteur (1 min)',
    pause: 'Pause',
    resume: 'Reprendre',
    reset: 'Réinitialiser',
    sound: 'Signal sonore à la fin',
    noSound: 'Impossible de faire sonner la cloche.',
    finished: 'Le temps est écoulé. Si vous avez terminé, cochez l’exercice ci-dessous.',
    temporary: 'Les réponses s’effacent si vous rechargez la page.',
    privacy: 'Les cases cochées sont mémorisées dans ce navigateur.',
    question: 'Quel problème souhaitez-vous résoudre ?',
    choices: [
      [
        '5-conflicts',
        'Comment reparler après une dispute ?',
        'Vérifiez que les deux personnes acceptent de se rencontrer, puis convenez d’une manière de réparer le tort causé.',
      ],
      [
        '6-technology',
        'Qui répond des erreurs d’un algorithme ?',
        'À qui demander des explications et comment faire réexaminer une décision ?',
      ],
      [
        '8-politics',
        'Qui peut demander des comptes aux responsables ?',
        'Comment contester une décision du conseil ? Que faire si le groupe se divise ?',
      ],
      [
        'community-guide',
        'Comment organiser une première rencontre ?',
        'Un ordre du jour de deux heures pour choisir ensemble une tâche commune.',
      ],
    ],
    all: 'Tous les modules et chemins de lecture',
    appendix: 'Annexe',
  },
  de: {
    illustration: 'Ein Wanderer überblickt ein Dorf am See. Der Weg spiegelt die Spirale um die Sonne wider.',
    intro: 'Spirale des Bewusstseins',
    start: 'Eine Minute üben',
    read: 'Manifest lesen',
    practice: 'Drei Minuten am Tag',
    guide:
      'Wähle einen passenden Moment. Jede Übung dauert eine Minute. Du kannst den Timer auch weglassen.',
    moments: [
      [
        'Morgen',
        'Was möchte ich heute tun?',
        'Nimm dir eine Sache vor und verbinde sie mit etwas, das du ohnehin tust. „Auf dem Heimweg von der Arbeit rufe ich Opa an.“',
      ],
      [
        'Vor einem Bildschirm',
        'Warum greife ich nach meinem Handy?',
        'Sag dir, was du vorhast und wann du damit fertig bist. Hast du nur aus Gewohnheit zum Handy gegriffen, leg es für fünf Minuten weg.',
      ],
      [
        'Abend',
        'Was hat meine Entscheidung verändert?',
        'Denk an ein Gespräch zurück. Wann hast du aufmerksam zugehört, wann warst du abgelenkt? Überlege, was du morgen ausprobieren willst.',
      ],
    ],
    play: 'Eine Minute starten',
    pause: 'Pause',
    resume: 'Fortsetzen',
    reset: 'Zurücksetzen',
    sound: 'Signalton am Ende',
    noSound: 'Der Glockenton konnte nicht abgespielt werden.',
    finished: 'Die Minute ist um. Wenn du die Übung abgeschlossen hast, setz unten ein Häkchen.',
    temporary: 'Beim Neuladen der Seite werden deine Antworten gelöscht.',
    privacy: 'Deine Häkchen bleiben nur in diesem Browser gespeichert.',
    question: 'Was möchtest du klären?',
    choices: [
      [
        '5-conflicts',
        'Wie kommen wir nach einem Streit wieder ins Gespräch?',
        'Wollen beide ein Treffen? Wie lässt sich der Schaden wiedergutmachen?',
      ],
      [
        '6-technology',
        'Wer trägt die Verantwortung für den Fehler eines Algorithmus?',
        'Wer kann die Entscheidung erklären und wie lässt sie sich überprüfen?',
      ],
      [
        '8-politics',
        'Wer kann die Verantwortlichen zur Rechenschaft ziehen?',
        'Was kannst du gegen einen Ratsbeschluss tun? Was hilft, wenn sich eine Gruppe spaltet?',
      ],
      [
        'community-guide',
        'Wie gestalten wir das erste Treffen?',
        'Mit diesem Ablaufplan könnt ihr in zwei Stunden eine gemeinsame Aufgabe finden.',
      ],
    ],
    all: 'Alle Module und Lesewege',
    appendix: 'Anhang',
  },
  pt: {
    illustration:
      'Um caminhante olha para uma aldeia à beira do lago. O caminho ecoa a espiral em torno do sol.',
    intro: 'Espiral da Consciência',
    start: 'Experimente um minuto',
    read: 'Ler o manifesto',
    practice: 'Três minutos por dia',
    guide: 'Escolha um momento que seja bom para você. Cada exercício leva um minuto. Use o temporizador se quiser.',
    moments: [
      [
        'Manhã',
        'O que eu gostaria de fazer hoje?',
        'Escolha algo para fazer junto com uma atividade da sua rotina. “Na volta do trabalho, vou ligar para o meu avô.”',
      ],
      [
        'Diante de uma tela',
        'Para que estou pegando o celular?',
        'Pense no que vai fazer e em que momento vai terminar. Se pegou o celular por hábito, deixe-o de lado por cinco minutos.',
      ],
      [
        'Noite',
        'Que diferença fez a minha escolha?',
        'Lembre-se de uma conversa. Quando você ouviu com atenção? Quando se distraiu? Decida o que vai experimentar amanhã.',
      ],
    ],
    play: 'Iniciar 1 minuto',
    pause: 'Pausa',
    resume: 'Retomar',
    reset: 'Zerar',
    sound: 'Som ao terminar',
    noSound: 'Não foi possível tocar o sino.',
    finished: 'O tempo acabou. Se você terminou, marque o exercício abaixo.',
    temporary: 'As respostas são apagadas ao recarregar a página.',
    privacy: 'As marcações ficam apenas neste navegador.',
    question: 'Que problema você quer resolver?',
    choices: [
      [
        '5-conflicts',
        'Como conversamos novamente depois de uma discussão?',
        'Veja se as duas pessoas aceitam se encontrar. Se aceitarem, combinem como reparar o dano.',
      ],
      [
        '6-technology',
        'Quem responde pelo erro de um algoritmo?',
        'Verifique quem pode explicar uma decisão e como solicitar uma revisão.',
      ],
      [
        '8-politics',
        'Quem pode cobrar explicações de quem decide?',
        'Veja como contestar uma decisão do conselho e o que fazer se o grupo se dividir.',
      ],
      [
        'community-guide',
        'Como organizar a primeira reunião?',
        'Com esta pauta de duas horas, o grupo escolhe uma tarefa para fazer em conjunto.',
      ],
    ],
    all: 'Todos os módulos e caminhos de leitura',
    appendix: 'Apêndice',
  },
  zh: {
    illustration: '行人俯瞰湖畔村庄。蜿蜒的小路与太阳周围的螺旋线遥相呼应。',
    intro: '意识螺旋',
    start: '试试一分钟练习',
    read: '阅读宣言',
    practice: '每天三分钟',
    guide: '选个合适的时间，每项练习做一分钟。也可以不用计时器。',
    moments: [
      [
        '早晨',
        '我今天想做什么？',
        '选一件事，想好在日常生活的哪个时候去做。比如：“下班回家的路上，我要给爷爷打个电话。”',
      ],
      [
        '在屏幕前',
        '我拿起手机是想做什么？',
        '想清楚要做什么、什么时候算做完。如果只是习惯性地拿起手机，就先把它放下五分钟。',
      ],
      [
        '晚上',
        '我的选择带来了什么变化？',
        '回想一次交谈。什么时候你在用心听，什么时候走了神？想好明天要试试什么做法。',
      ],
    ],
    play: '开始计时一分钟',
    pause: '暂停',
    resume: '继续',
    reset: '重置',
    sound: '结束时的钟声',
    noSound: '无法播放铃声。',
    finished: '一分钟到了。如果已经完成练习，请在下面打勾。',
    temporary: '刷新页面后，答案会被清除。',
    privacy: '勾选记录只保存在当前浏览器中。',
    question: '你想解决什么问题？',
    choices: [
      ['5-conflicts', '吵架之后，怎样重新开口？', '先弄清双方是否都愿意见面，再商量怎么弥补造成的伤害。'],
      ['6-technology', '谁要为算法的错误负责？', '查看谁可以解释决定以及如何请求复审。'],
      ['8-politics', '谁能向决策者问责？', '如何对理事会的决定提出异议？如果团体分裂了，该怎么办？'],
      ['community-guide', '第一次会议怎么开？', '参考这份两小时的议程，一起选出一件可以合作完成的事。'],
    ],
    all: '全部模块和阅读路线',
    appendix: '附录',
  },
  ar: {
    illustration: 'مسافر يطلّ على قرية بجوار بحيرة. يلتفّ الطريق مثل الخطّ اللولبي حول الشمس.',
    intro: 'لولب الوعي',
    start: 'جرّب تمرينًا لدقيقة',
    read: 'اقرأ البيان',
    practice: 'ثلاث دقائق في اليوم',
    guide: 'اختر وقتًا يناسبك. يستغرق كل تمرين دقيقة، ولك أن تؤدّيه من دون مؤقّت.',
    moments: [
      [
        'الصباح',
        'ماذا أود أن أفعل اليوم؟',
        'اختر عملًا واحدًا واربطه بموعد في يومك. «سأتصل بجدّي في طريق عودتي من العمل».',
      ],
      [
        'أمام شاشة',
        'لماذا أمسك بهاتفي؟',
        'حدّد ما تريد فعله ومتى ستنتهي منه. إذا أمسكت بالهاتف بحكم العادة، فضعه جانبًا لخمس دقائق.',
      ],
      [
        'المساء',
        'ما الذي تغيّر بفضل اختياري؟',
        'تذكّر محادثة واحدة. متى أصغيت باهتمام؟ ومتى شرد ذهنك؟ قرّر ما ستجرّبه غدًا.',
      ],
    ],
    play: 'ابدأ دقيقة',
    pause: 'إيقاف مؤقّت',
    resume: 'استئناف',
    reset: 'إعادة ضبط',
    sound: 'صوت الجرس في النهاية',
    noSound: 'تعذّر تشغيل صوت الجرس.',
    finished: 'انتهت الدقيقة. إذا أتممت التمرين فضع علامة بجواره أدناه.',
    temporary: 'تُمحى الإجابات عند إعادة تحميل الصفحة.',
    privacy: 'تُحفظ علامات الإنجاز في هذا المتصفّح فقط.',
    question: 'ما المسألة التي تريد حلّها؟',
    choices: [
      [
        '5-conflicts',
        'كيف نستأنف الحديث بعد شجار؟',
        'تأكّد من موافقة الطرفين على اللقاء، ثم اتفقوا على كيفية جبر الضرر.',
      ],
      [
        '6-technology',
        'من يتحمّل مسؤولية خطأ الخوارزمية؟',
        'كيف نعرف من يستطيع تفسير القرار وكيف نطلب مراجعته؟',
      ],
      [
        '8-politics',
        'من يحاسب صانعي القرار؟',
        'انظر كيف يمكن الطعن في قرار المجلس وماذا تفعل عندما تنقسم مجموعة.',
      ],
      ['community-guide', 'كيف نعقد أول اجتماع؟', 'استخدم جدول أعمال لمدة ساعتين لاختيار شيء واحد لفعله معاً.'],
    ],
    all: 'كل الوحدات ومسارات القراءة',
    appendix: 'ملحق',
  },
  hi: {
    illustration: 'एक राहगीर झील के किनारे बसे गाँव को देख रहा है। पगडंडी सूरज के चारों ओर बनी सर्पिल रेखा की तरह घूमती है।',
    intro: 'चेतना का सर्पिल',
    start: 'एक मिनट का अभ्यास',
    read: 'घोषणापत्र पढ़ें',
    practice: 'रोज़ तीन मिनट',
    guide: 'अपनी सुविधा का समय चुनें। हर अभ्यास एक मिनट का है। टाइमर का उपयोग आपकी इच्छा पर है।',
    moments: [
      ['सुबह', 'आज मैं क्या करना चाहूँगा?', 'एक काम चुनकर उसका समय तय करें। जैसे, काम से लौटते समय दादा को फ़ोन करूँगा।'],
      [
        'स्क्रीन के सामने',
        'मैं फ़ोन क्यों उठा रहा हूँ?',
        'काम और उसे ख़त्म करने का समय तय करें। आदत से उठाया हो तो पाँच मिनट के लिए रख दें।',
      ],
      ['शाम', 'मेरे चुनाव से क्या बदला?', 'एक बातचीत याद करें। कब ध्यान से सुन रहे थे? ध्यान कब भटका? कल क्या आज़माएँगे?'],
    ],
    play: 'एक मिनट शुरू करें',
    pause: 'रोकें',
    resume: 'जारी रखें',
    reset: 'फिर शुरू करें',
    sound: 'समाप्ति पर घंटी',
    noSound: 'घंटी नहीं बज सकी।',
    finished: 'एक मिनट पूरा हुआ। अभ्यास कर लिया हो तो नीचे निशान लगाएँ।',
    temporary: 'पेज दोबारा लोड करने पर आपके जवाब मिट जाएँगे।',
    privacy: 'आपके लगाए निशान इसी ब्राउज़र में सहेजे जाते हैं।',
    question: 'आप किस सवाल पर विचार करना चाहते हैं?',
    choices: [
      [
        '5-conflicts',
        'झगड़े के बाद फिर से बात कैसे शुरू करें?',
        'क्या दोनों मिलना चाहते हैं? जो नुकसान हुआ, उसकी भरपाई का तरीका मिलकर तय करें।',
      ],
      [
        '6-technology',
        'एल्गोरिदम की गलती की ज़िम्मेदारी किसकी है?',
        'कौन फ़ैसले की वजह समझा सकता है? उस पर दोबारा विचार करने की माँग कैसे करें?',
      ],
      [
        '8-politics',
        'फ़ैसले लेने वालों से जवाब कौन माँगेगा?',
        'परिषद के फ़ैसले पर आपत्ति कैसे उठाएँ? समूह दो हिस्सों में बँट जाए तो क्या करें?',
      ],
      ['community-guide', 'पहली बैठक कैसे करें?', 'दो घंटे में मिलकर एक काम चुनने के लिए बैठक की रूपरेखा देखें।'],
    ],
    all: 'सभी मॉड्यूल तथा पढ़ने के पथ',
    appendix: 'परिशिष्ट',
  },
};
