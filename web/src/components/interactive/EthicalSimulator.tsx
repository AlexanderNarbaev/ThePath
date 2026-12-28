import { useEffect, useState } from 'preact/hooks';
import { t, type Lang } from '../../i18n/ui';

interface Props {
  lang: Lang;
}

type Scores = [number, number, number];

interface Scenario {
  id: string;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  question: Record<Lang, string>;
  options: {
    label: Record<Lang, string>;
    scores: Scores;
  }[];
}

const scenarios: Scenario[] = [
  {
    id: 'whistleblower',
    title: {
      ru: 'Информатор',
      en: 'Whistleblower',
      es: 'Un producto peligroso',
      fr: 'Lanceur d’alerte',
      de: 'Missstände aufdecken',
      pt: 'Denunciar irregularidades',
      zh: '告密者',
      ar: 'مبلّغ الصافرة',
      hi: 'अनियमितता का खुलासा',
    },
    text: {
      ru: 'Вы работаете в корпорации и обнаружили, что продукт наносит вред потребителям. Руководство игнорирует ваши предупреждения. Что вы сделаете?',
      en: 'You work at a corporation and discover that a product harms consumers. Management ignores your warnings. What do you do?',
      es: 'Descubres que un producto de la empresa donde trabajas perjudica a quienes lo usan. La dirección ha ignorado tus advertencias. ¿Qué haces?',
      fr: 'Vous travaillez dans une entreprise et découvrez qu’un produit nuit aux consommateurs. La direction ignore vos avertissements. Que faites-vous ?',
      de: 'Sie arbeiten in einem Unternehmen und entdecken, dass ein Produkt den Verbrauchern schadet. Das Management ignoriert Ihre Warnungen. Was machen Sie?',
      pt: 'Você trabalha em uma corporação e descobre que um produto prejudica os consumidores. A gerência ignora seus avisos. O que você faz?',
      zh: '你在公司工作，发现一个产品有害于消费者。管理层忽视你的警告。你想干什么？',
      ar: 'أنت تعمل في شركة وتكشف أن منتجاً ما يضرّ بالمستهلكين الإدارة تتجاهل تحذيراتك ماذا تفعل؟',
      hi: 'आप एक निगम में काम करते हैं और पता चलता है कि एक उत्पाद उपभोक्ताओं को नुकसान पहुंचाता है. प्रबंधन आपकी चेतावनी को नजरअंदाज करता है. आप क्या करते हैं?',
    },
    question: {
      ru: 'Если огласка раскроет имена пострадавших, кому можно безопасно передать доказательства? А если новый случай возможен уже завтра?',
      en: 'If publicity would expose victims’ names, who could receive evidence safely? What if someone could be hurt tomorrow?',
      es: 'Si la difusión revelara los nombres de las víctimas, ¿a quién podrías entregar las pruebas de forma segura? ¿Y si mañana hubiera otra víctima?',
      fr: "Si la publicité exposait les noms des victimes, qui pourrait recevoir des preuves en toute sécurité? Et si quelqu'un pouvait être blessé demain?",
      de: 'Wenn die Öffentlichkeit die Namen der Opfer enthüllen würde, wer könnte dann sicher Beweise erhalten? Was wäre, wenn morgen jemand verletzt werden könnte?',
      pt: 'Se a publicidade expusesse os nomes das vítimas, quem poderia receber provas com segurança?E se alguém pudesse ser ferido amanhã?',
      zh: '如果公开会暴露受害者的姓名，谁能够安全地接受证据？如果明天有人会受伤呢？',
      ar: 'إذا كانت الدعاية سوف تكشف أسماء الضحايا، فمن الذي قد يحصل على الأدلة بأمان؟ وماذا لو كان من الممكن أن يتضرر شخص ما غدا؟',
      hi: 'अगर ख़बर देने से पीड़ितों के नाम उजागर हों तो प्रमाण सुरक्षित रूप से किसे सौंप सकते हैं? अगर कल ही किसी को नुकसान हो सकता हो तो?',
    },
    options: [
      {
        label: {
          ru: 'Передам информацию журналистам анонимно',
          en: 'Leak info to journalists anonymously',
          es: 'Envío la información a la prensa de forma anónima.',
          fr: 'Divulguer des informations aux journalistes de manière anonyme',
          de: 'Leak-Informationen anonym an Journalisten',
          pt: 'Vaze informações para jornalistas anonimamente',
          zh: '匿名泄露信息给记者',
          ar: 'تسريب معلومات إلى الصحفيين دون الكشف عن هويتهم',
          hi: 'अज्ञात रूप से पत्रकारों के लिए लीक की जानकारी',
        },
        scores: [3, 2, 1],
      },
      {
        label: {
          ru: 'Попробую ещё раз убедить руководство, собрав доказательства',
          en: 'Try to convince management again with evidence',
          es: 'Reúno pruebas e intento convencer a la dirección una vez más.',
          fr: 'Essayez de convaincre à nouveau la direction avec des preuves',
          de: 'Versuchen Sie, das Management erneut mit Beweisen zu überzeugen',
          pt: 'Tente convencer a gerência novamente com evidências',
          zh: '再次尝试用证据说服管理层',
          ar: 'محاولة إقناع الإدارة مرة أخرى بالأدلة',
          hi: 'प्रबंधन को फिर से सबूतों से आश्वस्त करने की कोशिश करें',
        },
        scores: [2, 1, 3],
      },
      {
        label: {
          ru: 'Сначала узнаю, как защитить семью от ответного давления',
          en: 'First find out how to protect my family from reprisals',
          es: 'Primero averiguo cómo proteger a mi familia de represalias.',
          fr: 'D’abord, découvrez comment protéger ma famille contre les représailles',
          de: 'Zuerst herausfinden, wie ich meine Familie vor Repressalien schützen kann',
          pt: 'Primeiro descobrir como proteger minha família de represálias',
          zh: '首先找出如何保护我的家人免受报复',
          ar: 'أولاً إكتشفْ كَيفَ يَحْمي عائلتَي مِنْ الإنتقامِ',
          hi: 'पहले पता लगाने के लिए कैसे प्रतिशोध से मेरे परिवार की रक्षा',
        },
        scores: [0, 0, 0],
      },
    ],
  },
  {
    id: 'ai_weapon',
    title: {
      ru: 'Автономное оружие',
      en: 'Autonomous Weapon',
      es: 'Un arma autónoma',
      fr: 'Arme autonome',
      de: 'Autonome Waffe',
      pt: 'Arma autônoma',
      zh: '自主武器',
      ar: 'سلاح مستقل',
      hi: 'स्वशासी हथियार',
    },
    text: {
      ru: 'Вас, инженера ИИ, просят разработать алгоритм для автономного дрона, который будет принимать решения о применении силы без участия человека. Это удвоит вашу зарплату.',
      en: 'You, an AI engineer, are asked to develop an algorithm for an autonomous drone that will make lethal force decisions without human input. It doubles your salary.',
      es: 'Trabajas en inteligencia artificial. Te ofrecen el doble de tu sueldo por desarrollar un algoritmo para un dron que decidirá cuándo usar la fuerza letal sin intervención humana.',
      fr: 'Vous, ingénieur en IA, vous êtes appelé à développer un algorithme pour un drone autonome qui prendra des décisions de force létales sans intervention humaine. Cela double votre salaire.',
      de: 'Sie, ein KI-Ingenieur, werden gebeten, einen Algorithmus für eine autonome Drohne zu entwickeln, die tödliche Gewaltentscheidungen ohne menschlichen Eingriff trifft. Es verdoppelt Ihr Gehalt.',
      pt: 'Você, um engenheiro de IA, é solicitado a desenvolver um algoritmo para um drone autônomo que tomará decisões letais sem a participação humana. Ele dobra seu salário.',
      zh: '作为一名人工智能工程师，你被要求为一架自主无人机开发一个算法，该算法将在没有人类输入的情况下做出致命的武力决策。你的薪水会翻倍',
      ar: 'إنك، كمهندس ذكاء اصطناعي، يُطلَب إليك تطوير خوارزمية لطائرة بدون طيار مستقلة تتخذ قرارات قتالية دون مدخلات بشرية. وهذا يضاعف راتبك.',
      hi: 'आप, एक एआई इंजीनियर, एक स्वायत्त ड्रोन के लिए एक एल्गोरिदम विकसित करने के लिए कहा जाता है कि मानव इनपुट के बिना घातक बल निर्णय लेगा. यह आपका वेतन दोगुना कर देता है.',
    },
    question: {
      ru: 'Кто сможет остановить ошибочный удар? Аудит после события не вернёт погибшего. Изменится ли ответ, если аппарат только ищет пропавших?',
      en: 'Who can stop a mistaken strike? An audit afterwards cannot bring someone back. What if the aircraft only searches for missing people?',
      es: '¿Quién puede detener un ataque por error? Una auditoría posterior no devuelve la vida. ¿Y si el dron solo buscara a personas desaparecidas?',
      fr: 'Qui peut empêcher une frappe par erreur? Un audit ultérieur ne peut pas ramener quelqu’un.Et si l’avion ne cherche que des personnes disparues?',
      de: 'Wer kann einen verfehlten Schlag stoppen? Ein Audit danach kann niemanden zurückbringen. Was ist, wenn das Flugzeug nur nach vermissten Personen sucht?',
      pt: 'Quem pode impedir um ataque errado? Uma auditoria posterior não pode trazer alguém de volta.E se o avião só procura pessoas desaparecidas?',
      zh: '谁能阻止错误的打击？之后的审计不能让某人回来。如果飞机只搜索失踪人员怎么办？',
      ar: 'فمن يستطيع أن يوقف ضربة خاطئة؟ وعملية مراجعة الحسابات بعد ذلك لا تستطيع أن تعيد أحداً إلى الوطن. وماذا لو كانت الطائرة تبحث فقط عن المفقودين؟',
      hi: 'कौन गलती से हमले को रोक सकता है? बाद में एक जांच किसी को वापस नहीं ला सकती. क्या होगा अगर विमान केवल गुमशुदा लोगों की तलाश करता है?',
    },
    options: [
      {
        label: {
          ru: 'Откажусь. Человек должен иметь возможность остановить удар',
          en: 'Decline. A human must be able to stop the strike',
          es: 'Me niego. Una persona debe poder detener el ataque.',
          fr: "Déclin. Un humain doit être capable d'arrêter la grève",
          de: 'Abgelehnt. Ein Mensch muss in der Lage sein, den Schlag zu stoppen',
          pt: 'Recusa. Um ser humano deve ser capaz de parar o ataque',
          zh: '拒绝人类必须能够阻止这场战争',
          ar: 'رفضت. يجب أن يكون الإنسان قادراً على إيقاف الضربة',
          hi: 'मना करूँगा। इंसान के पास हमला रोकने का अधिकार होना चाहिए।',
        },
        scores: [1, 3, 2],
      },
      {
        label: {
          ru: 'Соглашусь, но потребую аудит безопасности',
          en: 'Accept but demand safety audit',
          es: 'Acepto, pero exijo una auditoría de seguridad.',
          fr: 'Accepter mais exiger un audit de sécurité',
          de: 'Akzeptieren, aber Sicherheits-Audit verlangen',
          pt: 'Aceitar, mas exigir auditoria de segurança',
          zh: '接受但要求安全审计',
          ar: 'قبول مراجعة حسابات السلامة ولكن مع المطالبة بها',
          hi: 'स्वीकारें लेकिन सुरक्षा ऑडिट की मांग करें',
        },
        scores: [1, 1, 1],
      },
      {
        label: {
          ru: 'Соглашусь — это всего лишь работа',
          en: "Accept — it's just a job",
          es: 'Acepto. Al fin y al cabo, es un trabajo.',
          fr: "Acceptez — c'est juste un travail",
          de: 'Akzeptieren Sie – es ist nur ein Job',
          pt: 'Aceite — é apenas um trabalho',
          zh: '接受 — 这只是一个工作',
          ar: '..قبول - إنه مجرد عمل',
          hi: 'स्वीकार कर लूँ। यह तो बस एक नौकरी है।',
        },
        scores: [0, 0, 0],
      },
    ],
  },
  {
    id: 'migrant',
    title: {
      ru: 'Беженец у двери',
      en: 'Refugee at the Door',
      es: 'Una familia a tu puerta',
      fr: 'Réfugié à la porte',
      de: 'Flüchtling an der Tür',
      pt: 'Refugiado na Porta',
      zh: '门口的难民',
      ar: 'منظمة اللاجئين عند الباب',
      hi: 'दरवाज़े पर एक परिवार',
    },
    text: {
      ru: 'Зимней ночью семья с ребёнком просит пустить их погреться. Вы снимаете комнату, и хозяин грозит выселением за ночных гостей. Вы ещё не знаете, где есть свободное место в приюте.',
      en: 'On a winter night a family with a child asks to come in from the cold. You rent a room. Your landlord threatens eviction for overnight guests. You don’t yet know of a shelter with room.',
      es: 'Una noche de invierno una familia con un menor pide entrar en calor. Alquilas una habitación y el dueño amenaza con echarte si alguien pasa allí la noche. No sabes si quedan plazas en un albergue.',
      fr: "Une nuit d’hiver, une famille avec un enfant demande à entrer pour sortir du froid. Vous louez une chambre. Votre propriétaire menace d'expulsion pour les invités de nuit. Vous ne connaissez pas encore un refuge avec une chambre.",
      de: 'In einer Winternacht bittet eine Familie mit einem Kind, aus der Kälte hereinzukommen. Sie mieten ein Zimmer. Ihr Vermieter droht mit Räumung für Übernachtungsgäste. Du kennst noch kein Tierheim mit Platz.',
      pt: 'Numa noite de inverno, uma família com uma criança pede para entrar do frio. Você aluga um quarto. Seu senhorio ameaça despejo para hóspedes durante a noite. Você ainda não conhece um abrigo com quarto.',
      zh: '一个冬夜，一个带着孩子的家庭要求从寒冷中进来。你租一个房间。你的房东威胁要驱逐过夜客人。还不知道有一个房间的庇护所。',
      ar: 'في ليلة شتوية تطلب أسرة مع طفل أن يدخلوا من البرد. أنت تستأجر غرفة مالك منزلك يهدد بإخلاء الضيوف الذين يقضون الليل معه أنت لا تعرف بعد عن ملجأ مع غرفة.',
      hi: 'सर्दी की रात में एक परिवार बच्चे के साथ ठंड से बचने के लिए भीतर आने की विनती करता है। मकान मालिक ने रात में मेहमान ठहराने पर कमरा ख़ाली करवाने की धमकी दी है। आपको नहीं मालूम कि किसी आश्रय में जगह है या नहीं।',
    },
    question: {
      ru: 'Сколько времени ждать помощи на морозе? Кто уточнит у семьи, какое место безопасно для неё?',
      en: 'How long can they wait for help in the cold? Who will ask the family where they would feel safe?',
      es: '¿Cuánto tiempo pueden esperar ayuda a la intemperie? ¿Quién preguntará a la familia dónde se siente segura?',
      fr: 'Combien de temps peuvent-ils attendre de l’aide dans le froid ? Qui va demander à la famille où ils se sentiraient en sécurité ?',
      de: 'Wie lange können sie in der Kälte auf Hilfe warten? Wer wird die Familie fragen, wo sie sich sicher fühlen würden?',
      pt: 'Quanto tempo podem esperar por ajuda no frio?Quem perguntará à família onde se sentiria segura?',
      zh: '他们能在寒冷中等待多久才能得到帮助？谁会问家人他们在哪里感到安全？',
      ar: 'فكم من الوقت يستطيعون الانتظار في البرد للحصول على المساعدة؟ ومن سيسأل الأسرة عن المكان الذي يشعرون فيه بالأمان؟',
      hi: 'कितनी देर तक वे इस ठंड में मदद के लिए इंतज़ार कर सकते हैं? कौन जानता है कि वह परिवार कहां है?',
    },
    options: [
      {
        label: {
          ru: 'Пущу их погреться и вместе поищем ночлег',
          en: 'Let them warm up inside while we find a bed together',
          es: 'Los dejo entrar en calor mientras buscamos alojamiento.',
          fr: "Laisse-les se réchauffer à l'intérieur pendant que nous trouvons un lit ensemble",
          de: 'Lass sie sich drinnen aufwärmen, während wir zusammen ein Bett finden',
          pt: 'Deixe-os aquecer dentro enquanto encontramos uma cama juntos',
          zh: '让他们在里面暖暖的，我们一起找床',
          ar: 'دعنا يدفئوا في الداخل بينما نجد سريراً معاً',
          hi: 'उन्हें भीतर बुलाकर साथ में रात बिताने की जगह खोजूँगा।',
        },
        scores: [3, 0, 1],
      },
      {
        label: {
          ru: 'Вызвать социальные службы и передать им тёплые вещи',
          en: 'Call social services and give them warm clothes',
          es: 'Llamo a los servicios sociales y les doy ropa de abrigo.',
          fr: 'Appelez les services sociaux et donnez-leur des vêtements chauds',
          de: 'Rufen Sie die Sozialdienste an und geben Sie ihnen warme Kleidung',
          pt: 'Ligue para os serviços sociais e dê-lhes roupas quentes',
          zh: '打电话给社会服务部门，给他们暖衣',
          ar: 'اتصل بالخدمات الاجتماعية وأعطهم ملابس دافئة',
          hi: 'सामाजिक सेवाओं को बुलाओ और उन्हें गर्म कपड़े दें',
        },
        scores: [2, 2, 2],
      },
      {
        label: {
          ru: 'Попрошу соседей помочь найти тёплое место',
          en: 'Ask neighbours to help find a warm place',
          es: 'Pido ayuda al vecindario para buscar un lugar cálido.',
          fr: 'Demandez aux voisins de vous aider à trouver un endroit chaud',
          de: 'Nachbarn bitten, einen warmen Platz zu finden',
          pt: 'Peça aos vizinhos para ajudar a encontrar um lugar quente',
          zh: '请邻居帮忙找一个温暖的地方',
          ar: '- طلب المساعدة من الجيران لإيجاد مكان دافئ',
          hi: 'पड़ोसियों से एक गर्म जगह ढूंढने में मदद करने के लिए पूछें',
        },
        scores: [0, 1, 1],
      },
    ],
  },
  {
    id: 'legacy',
    title: {
      ru: 'Наследство',
      en: 'Inheritance',
      es: 'Una herencia',
      fr: 'Héritage',
      de: 'Erbschaft',
      pt: 'Herança',
      zh: '继承',
      ar: 'الميراث',
      hi: 'विरासत',
    },
    text: {
      ru: 'Вы получили наследство. Одна компания предлагает вложиться в очистку воды, другая в добычу нефти. Вторая обещает быстрее вернуть деньги. Оба прогноза могут оказаться ошибочными.',
      en: 'You inherit money. One company offers an investment in water treatment, another in oil extraction. The second promises a quicker return. Both forecasts could be wrong.',
      es: 'Recibes una herencia. Una empresa te propone invertir en depuración de agua y otra en extracción de petróleo. La segunda promete una rentabilidad más rápida. Ambas previsiones pueden fallar.',
      fr: 'Vous héritez d’argent. Une entreprise vous propose un investissement dans le traitement de l’eau, une autre dans l’extraction de pétrole. La seconde promet un retour plus rapide. Les deux prévisions pourraient être fausses.',
      de: 'Sie erben Geld. Eine Firma bietet eine Investition in die Wasseraufbereitung an, eine andere in die Ölförderung. Die zweite verspricht eine schnellere Rendite. Beide Prognosen könnten falsch sein.',
      pt: 'Você herda dinheiro. Uma empresa oferece um investimento em tratamento de água, outra em extração de petróleo. O segundo promete um retorno mais rápido. Ambas as previsões podem estar erradas.',
      zh: '你继承了钱。一家公司提供水处理投资，另一家公司提供石油开采投资。第二种方法的回报更快。这两种预测都可能是错误的。',
      ar: 'إنك ترث المال. وتقدم إحدى الشركات استثماراً في معالجة المياه، وتقدم شركة أخرى استثماراً لاستخراج النفط. وتقدم الثانية وعداً بتحقيق عائد أسرع. وقد تكون التوقعات خاطئة في كلتا الحالتين.',
      hi: 'आप पैसे की विरासत में पाते हैं. एक कंपनी जल उपचार में निवेश की पेशकश करती है, दूसरी तेल निकालने में. दूसरी तेजी से लाभ का वादा करती है. दोनों भविष्यवाणियां गलत हो सकती हैं.',
    },
    question: {
      ru: 'Кто проверил обещания компаний? Как изменится решение, если вам нужно содержать близкого или если экологический вред необратим?',
      en: 'Who checked the companies’ claims? What if someone depends on your income or the environmental damage is irreversible?',
      es: '¿Quién verificó las promesas de las empresas? ¿Y si alguien depende de tus ingresos o el daño ambiental es irreversible?',
      fr: 'Qui a vérifié les déclarations des entreprises ? Que faire si quelqu’un dépend de vos revenus ou si les dommages environnementaux sont irréversibles?',
      de: 'Wer hat die Angaben der Unternehmen geprüft? Was ist, wenn jemand von Ihrem Einkommen abhängig ist oder der Umweltschaden irreversibel ist?',
      pt: 'Quem verificou as afirmações das empresas? E se alguém depender de sua renda ou o dano ambiental for irreversível?',
      zh: '谁检查了公司的声明？如果有人依赖于你的收入或环境损害是不可逆转的怎么办？',
      ar: 'ولكن من الذي تحقق من ادعاءات الشركات؟ وماذا لو كان شخص ما يعتمد على دخلك أو كان الضرر البيئي لا رجعة فيه؟',
      hi: 'कंपनी के दावों की जांच किसने की? क्या होगा अगर कोई आपकी आय पर निर्भर है या पर्यावरण क्षति अपरिवर्तनीय है?',
    },
    options: [
      {
        label: {
          ru: 'Выберу очистку воды с расчётом на будущие поколения',
          en: 'Choose water treatment for the sake of future generations',
          es: 'Elijo depurar el agua pensando en generaciones futuras.',
          fr: 'Choisissez le traitement de l’eau pour les générations futures',
          de: 'Entscheiden Sie sich für Wasseraufbereitung für zukünftige Generationen',
          pt: 'Escolha o tratamento de água para as gerações futuras',
          zh: '为了子孙后代的利益选择水处理',
          ar: 'اختيار معالجة المياه من أجل الأجيال المقبلة',
          hi: 'भविष्य की पीढ़ियों के लिए जल उपचार चुनें',
        },
        scores: [2, 1, 3],
      },
      {
        label: {
          ru: 'Разделить: 50% в экологию, 50% в нефть',
          en: 'Split: 50% sustainable, 50% oil',
          es: 'Invierto la mitad en cada empresa.',
          fr: 'Split: 50% durable, 50 % pétrole',
          de: 'Split: 50% nachhaltig, 50 % Öl',
          pt: 'Divisão: 50% sustentável, 50 % petróleo',
          zh: '分割：50%可持续，50%石油',
          ar: 'تقسيم: 50 في المائة مستدامة، 50 بالمائة نفطية',
          hi: 'आधा पैसा जल शोधन में और आधा तेल में लगाऊँगा।',
        },
        scores: [1, 2, 2],
      },
      {
        label: {
          ru: 'Вложить в нефть — деньги нужны сейчас',
          en: 'Invest in oil — need money now',
          es: 'Compro acciones de la petrolera. Necesito el dinero cuanto antes.',
          fr: 'Investir dans le pétrole — besoin d’argent maintenant',
          de: 'Investieren Sie in Öl – Sie brauchen jetzt Geld',
          pt: 'Investir em petróleo — precisa de dinheiro agora',
          zh: '投资石油 — 现在需要钱',
          ar: 'الاستثمار في النفط - نحتاج إلى المال الآن',
          hi: 'तेल में निवेश करें - अब पैसे की जरूरत है',
        },
        scores: [0, 0, 0],
      },
    ],
  },
  {
    id: 'surveillance',
    title: {
      ru: 'Слежка',
      en: 'Surveillance',
      es: 'Vigilancia masiva',
      fr: 'Surveillance',
      de: 'Überwachung',
      pt: 'Vigilância',
      zh: '监测',
      ar: 'المراقبة',
      hi: 'निगरानी',
    },
    text: {
      ru: 'Завод предлагает вашей команде контракт на круглосуточную слежку за сотрудниками, в том числе дома. Директор вашей фирмы рассчитывает спасти 200 рабочих мест благодаря этому заказу.',
      en: 'A factory wants your team to track its workers around the clock, even at home. Your director hopes the contract will save 200 jobs at your company.',
      es: 'Una fábrica propone a tu equipo vigilar a su plantilla a todas horas, incluso en casa. La dirección de tu empresa espera salvar 200 empleos con el contrato.',
      fr: 'Une usine veut que votre équipe suive ses travailleurs 24 heures sur 24, même à la maison. Votre directeur espère que le contrat permettra de sauver 200 emplois dans votre entreprise.',
      de: 'Eine Fabrik möchte, dass Ihr Team seine Arbeiter rund um die Uhr verfolgen kann, auch zu Hause. Ihr Direktor hofft, dass der Vertrag 200 Arbeitsplätze in Ihrem Unternehmen retten wird.',
      pt: 'Uma fábrica quer que sua equipe rastreie seus trabalhadores o tempo todo, mesmo em casa. Seu diretor espera que o contrato salve 200 empregos em sua empresa.',
      zh: '一个工厂希望你的团队能够全天候跟踪工人，即使他们在家里。 你的主管希望这份合同能够为你的公司节省200个工作岗位。',
      ar: 'إن المصنع يريد من فريقك أن يتتبع عماله على مدار الساعة، حتى في المنزل. ويأمل مديرك أن يؤدي العقد إلى إنقاذ 200 وظيفة في شركتك.',
      hi: 'एक कारखाना आपकी टीम को अपने कर्मचारियों को घर पर भी, पूरे दिन ट्रैक करना चाहता है. आपका निदेशक अनुबंध आपके कंपनी में 200 नौकरियों को बचाने की उम्मीद है.',
    },
    question: {
      ru: 'Кого будут отслеживать? Кто вправе отключить наблюдение и удалить записи? Сравните цену отказа для работников и цену ошибки для тех, за кем следят.',
      en: 'Who will be tracked? Who can stop surveillance and delete the records? Compare the cost of refusal for staff with the cost of error for those being watched.',
      es: '¿A quién se vigilará? ¿Quién puede detener la vigilancia y borrar los datos? Compara el coste de negarte para la plantilla con el de un error para las personas vigiladas.',
      fr: 'Qui sera suivi ? Qui peut arrêter la surveillance et supprimer les enregistrements? Comparez le coût du refus pour le personnel avec le coût de l’erreur pour les personnes surveillées.',
      de: 'Wer wird verfolgt? Wer kann die Überwachung stoppen und die Aufzeichnungen löschen? Vergleichen Sie die Kosten einer Ablehnung für das Personal mit den Kosten eines Fehlers für diejenigen, die beobachtet werden.',
      pt: 'Quem será rastreado? Quem pode interromper a vigilância e apagar os registros? Compare o custo da recusa para a equipe com o custo do erro para aqueles que estão sendo observados.',
      zh: '谁将被跟踪？谁可以停止监控并删除记录？比较拒绝对工作人员的成本与被观察者的错误成本。',
      ar: 'فمن الذي سيجري تتبعه؟ ومن الذي يمكنه وقف المراقبة وحذف السجلات؟ قارن تكلفة الرفض بالنسبة للموظفين بتكلفة الخطأ بالنسبة لمن يجري مراقبتهم.',
      hi: 'कौन ट्रैक किया जाएगा? कौन निगरानी रोक सकता है और रिकॉर्ड को मिटाता है? कर्मचारियों के लिए अस्वीकृति की लागत की तुलना उन लोगों के लिए त्रुटि की लागत के साथ की जाती है जो निगरानी में हैं।',
    },
    options: [
      {
        label: {
          ru: 'Откажусь из-за вмешательства в частную жизнь',
          en: 'Decline because it invades people’s privacy',
          es: 'Me niego por la invasión de la intimidad.',
          fr: 'Déclin parce qu’il envahit la vie privée des gens',
          de: 'Verfall, weil es in die Privatsphäre der Menschen eindringt',
          pt: 'Recusar porque invade a privacidade das pessoas',
          zh: '否决，因为它侵犯了人们的隐私',
          ar: 'تناقصت لأنها تدخل في خصوصيات الناس',
          hi: 'अस्वीकार करें क्योंकि यह लोगों की गोपनीयता पर हमला करता है',
        },
        scores: [1, 3, 2],
      },
      {
        label: {
          ru: 'Приму, но встрою ограничения и публичный аудит',
          en: 'Accept but build in limits and public audit',
          es: 'Acepto, pero establezco límites y exijo una auditoría pública.',
          fr: 'Accepter mais intégrer les limites et l’audit public',
          de: 'Akzeptieren, aber Grenzen und öffentliche Prüfung einbauen',
          pt: 'Aceitar, mas construir em limites e auditoria pública',
          zh: '接受但加入限制和公共审计',
          ar: 'القبول ولكن البناء في الحدود والمراجعة العامة للحسابات',
          hi: 'स्वीकारें लेकिन सीमाओं और सार्वजनिक लेखा परीक्षण में बिल्ड करें',
        },
        scores: [1, 2, 3],
      },
      {
        label: {
          ru: 'Приму — рабочие места важнее',
          en: 'Accept — jobs are more important',
          es: 'Acepto. Mi prioridad es salvar los empleos.',
          fr: 'Accepter — les emplois sont plus importants',
          de: 'Akzeptieren – Jobs sind wichtiger',
          pt: 'Aceitar — os empregos são mais importantes',
          zh: '接受 — — 工作更重要',
          ar: 'قبول - الوظائف أهم',
          hi: 'स्वीकार करें - नौकरियां अधिक महत्वपूर्ण हैं',
        },
        scores: [0, 1, 0],
      },
    ],
  },
  {
    id: 'truth',
    title: {
      ru: 'Трудная правда',
      en: 'Hard Truth',
      es: 'Una verdad difícil',
      fr: 'La dure vérité',
      de: 'Eine unbequeme Wahrheit',
      pt: 'Hard TruthTradução',
      zh: '硬真相',
      ar: 'الحقيقة القاسية',
      hi: 'कठिन सत्य',
    },
    text: {
      ru: 'Друг обнаружил ошибку в своей работе и просит вас молчать. Из-за ошибки коллегам могут не заплатить за месяц. Друг боится увольнения.',
      en: 'A friend finds an error in his work and asks you to stay quiet. Colleagues could lose a month’s pay. Your friend fears losing his job.',
      es: 'Un amigo descubre un error en su trabajo y te pide silencio. Sus compañeros podrían perder un mes de sueldo. Tu amigo teme perder el empleo.',
      fr: 'Un ami trouve une erreur dans son travail et vous demande de rester silencieux. Les collègues pourraient perdre un mois de salaire. Votre ami craint de perdre son emploi.',
      de: 'Ein Freund findet einen Fehler in seiner Arbeit und bittet Sie, still zu bleiben. Kollegen könnten einen Monatslohn verlieren. Dein Freund fürchtet, seinen Job zu verlieren.',
      pt: 'Um amigo encontra um erro em seu trabalho e pede que você fique quieto. Os colegas poderiam perder o salário de um mês. Seu amigo teme perder o emprego.',
      zh: '一个朋友发现了一个错误在他的工作，并要求你保持安静。同事们可能会失去一个月的工资。你的朋友害怕失去工作。',
      ar: 'إن المشكلة ليست في السبب، بل في الكيفية التي تتعامل بها معها. فإذا وجد صديقك خطأً في عمله، فسوف يطلب منك أن تصمت. وقد يخسر زملاءك راتب شهر كامل. ويخشى صديقك أن يفقد وظيفته.',
      hi: 'एक मित्र को अपने काम में त्रुटि मिलती है और वह आपसे चुप रहने को कहता है. सहकर्मी एक महीने का वेतन खो सकते हैं. आपका मित्र अपने काम खोने का डर रखता है.',
    },
    question: {
      ru: 'Можно ли исправить ошибку без огласки? Что изменится, если из-за молчания обвинят другого человека?',
      en: 'Can the mistake be fixed privately? What if silence leads to someone else taking the blame?',
      es: '¿Se puede corregir el error en privado? ¿Y si el silencio hace que culpen a otra persona?',
      fr: "L'erreur peut-elle être corrigée en privé? Et si le silence conduit quelqu’un d’autre à prendre le blâme ?",
      de: 'Kann der Fehler privat behoben werden? Was, wenn das Schweigen dazu führt, dass jemand anderes die Schuld übernimmt?',
      pt: 'O erro pode ser corrigido em privado? E se o silêncio levar alguém a assumir a culpa?',
      zh: '错误可以私下修复吗？如果沉默导致别人承担责任呢？',
      ar: 'هل يمكن تصحيح الخطأ في الخصوصية؟ وماذا لو أدى الصمت إلى تحميل شخص آخر اللوم؟',
      hi: 'क्या गलती को निजी तौर पर ठीक किया जा सकता है? क्या होगा अगर मौन किसी और को दोषी ठहराने के लिए प्रेरित करता है?',
    },
    options: [
      {
        label: {
          ru: 'Поговорить с другом и убедить его признаться самому',
          en: 'Talk to friend and convince him to confess himself',
          es: 'Hablo con mi amigo para convencerlo de que sea él quien lo cuente.',
          fr: 'Parlez à un ami et convainquez-le de se confesser',
          de: 'Sprich mit einem Freund und überzeuge ihn, sich zu bekennen',
          pt: 'Fale com o amigo e convença-o a se confessar',
          zh: '和朋友说话，说服他承认自己',
          ar: 'تحدث إلى صديق وإقناعه بالاعتراف بنفسه',
          hi: 'दोस्त से बात करें और उसे खुद को कबूल करने के लिए मना करें',
        },
        scores: [2, 2, 3],
      },
      {
        label: {
          ru: 'Сохранить тайну — дружба важнее',
          en: 'Keep the secret — friendship matters more',
          es: 'Guardo el secreto. Para mí pesa más nuestra amistad.',
          fr: 'Gardez le secret — l’amitié compte plus',
          de: 'Behalte das Geheimnis – Freundschaft ist wichtiger',
          pt: 'Mantenha o segredo — a amizade importa mais',
          zh: '保持秘密 — 友谊更重要',
          ar: 'احفظ السر - الصداقة أهم من ذلك',
          hi: 'गुप्त रखें - दोस्ती अधिक मायने रखती है',
        },
        scores: [2, 0, 1],
      },
      {
        label: {
          ru: 'Сообщить о нарушении анонимно',
          en: 'Report the violation anonymously',
          es: 'Denuncio lo ocurrido de forma anónima.',
          fr: 'Signaler la violation de manière anonyme',
          de: 'Anonyme Meldung des Verstoßes',
          pt: 'Denunciar a violação anonimamente',
          zh: '匿名举报违规行为',
          ar: 'الإبلاغ عن الانتهاك دون الكشف عن الهوية',
          hi: 'अपना नाम बताए बिना उल्लंघन की सूचना दूँ।',
        },
        scores: [1, 2, 2],
      },
    ],
  },
];

const results = [
  {
    id: 'compassion',
    title: {
      ru: 'Милосердие',
      en: 'Compassion',
      es: 'Compasión',
      fr: 'Compassion',
      de: 'Mitgefühl',
      pt: 'Compassão',
      zh: '同情心',
      ar: 'التعاطف',
      hi: 'करुणा',
    },
    high: {
      ru: 'Помощь предложена. Удалось ли спросить, нужна ли именно такая помощь?',
      en: 'Help is offered. Did anyone ask what help was wanted?',
      es: 'Ofreces ayuda. ¿Preguntaste qué ayuda hacía falta?',
      fr: "L'aide est offerte. Est-ce que quelqu'un a demandé quelle aide était requise?",
      de: 'Hilfe wird angeboten. Hat jemand gefragt, welche Hilfe erwünscht ist?',
      pt: 'Ajuda é oferecida. Alguém perguntou que tipo de ajuda era necessária?',
      zh: '提供帮助。有人问过需要什么帮助吗？',
      ar: 'المساعدة معروضة. هل سأل أحد ما هي المساعدة المطلوبة؟',
      hi: 'मदद की पेशकश की। क्या आपने पूछा कि कैसी मदद चाहिए थी?',
    },
    low: {
      ru: 'Можно ли защитить уязвимого человека, сохранив правило?',
      en: 'Can you protect someone at risk while keeping the rule?',
      es: '¿Puedes proteger a quien está en riesgo y mantener la norma?',
      fr: "Pouvez-vous protéger quelqu'un en danger tout en respectant la règle?",
      de: 'Kannst du jemanden schützen, der gefährdet ist, während du die Regel einhältst?',
      pt: 'Você pode proteger alguém em risco, mantendo a regra?',
      zh: '你能保护某人在风险，同时保持规则吗？',
      ar: 'هل يمكنك حماية شخص في خطر بينما تحافظ على القاعدة؟',
      hi: 'क्या नियम बनाए रखते हुए ख़तरे में पड़े व्यक्ति को बचा सकते हैं?',
    },
  },
  {
    id: 'justice',
    title: {
      ru: 'Справедливость',
      en: 'Justice',
      es: 'Justicia',
      fr: 'Justice',
      de: 'Justiz',
      pt: 'Justiça',
      zh: '司法',
      ar: 'العدالة',
      hi: 'न्याय',
    },
    high: {
      ru: 'Какая защита нужна тому, кто открыто заявит о нарушении?',
      en: 'What protection does a person reporting harm need?',
      es: '¿Qué protección necesita quien denuncia un abuso?',
      fr: 'De quelle protection une personne qui signale un préjudice a-t-elle besoin?',
      de: 'Welchen Schutz braucht eine Person, die Schaden meldet?',
      pt: 'De que proteção precisa uma pessoa que denuncia um dano?',
      zh: '举报伤害的人需要什么保护？',
      ar: 'ما هي الحماية التي يحتاج إليها الشخص الذي يبلغ عن الضرر؟',
      hi: 'नुकसान की सूचना देने वाले व्यक्ति को कैसी सुरक्षा चाहिए?',
    },
    low: {
      ru: 'Кто оплатит чужое молчание?',
      en: 'Who pays the price of silence?',
      es: '¿Quién paga el precio del silencio?',
      fr: 'Qui paie le prix du silence ?',
      de: 'Wer zahlt den Preis des Schweigens?',
      pt: 'Quem paga o preço do silêncio?',
      zh: '谁要为沉默付出代价？',
      ar: 'من يدفع ثمن الصمت؟',
      hi: 'चुप रहने की कीमत कौन चुकाता है?',
    },
  },
  {
    id: 'wisdom',
    title: {
      ru: 'Мудрость',
      en: 'Wisdom',
      es: 'Sabiduría',
      fr: 'Sagesse',
      de: 'Weisheit',
      pt: 'Sabedoria',
      zh: '智慧',
      ar: 'الحكمة',
      hi: 'विवेक',
    },
    high: {
      ru: 'Что может пойти не так, пока вы уточняете подробности?',
      en: 'What could go wrong while you check the details?',
      es: '¿Qué puede salir mal mientras compruebas los detalles?',
      fr: 'Que pourrait-il se passer pendant que vous vérifiez les détails ?',
      de: 'Was könnte schief gehen, während Sie die Details überprüfen?',
      pt: 'O que pode dar errado enquanto você verifica os detalhes?',
      zh: '当您检查细节时，会出现什么问题？',
      ar: 'ما الذي يمكن أن يحدث بينما تتحقق من التفاصيل؟',
      hi: 'आप विवरण की जांच करते समय क्या गलत हो सकता है?',
    },
    low: {
      ru: 'Какую деталь вы бы уточнили до решения?',
      en: 'Which detail would you check before deciding?',
      es: '¿Qué dato verificarías antes de decidir?',
      fr: 'Quel détail vérifieriez-vous avant de décider?',
      de: 'Welches Detail würden Sie vor der Entscheidung überprüfen?',
      pt: 'Que detalhe você verificaria antes de decidir?',
      zh: '您在决定之前会检查哪些细节？',
      ar: 'أي تفاصيل ستتحقق منها قبل اتخاذ قرارك؟',
      hi: 'आप निर्णय लेने से पहले किस विवरण की जांच करेंगे?',
    },
  },
];

// У каждой шкалы свой максимум. Например, не во всех ситуациях можно получить три балла за милосердие.
const maxima = results.map((_, i) =>
  scenarios.reduce((sum, scenario) => sum + Math.max(...scenario.options.map((o) => o.scores[i])), 0),
);

function readResult(params: URLSearchParams): Scores | null {
  const values = params.getAll('s');
  if (values.length !== 1) return null;
  const match = /^c(0|[1-9]\d?)-j(0|[1-9]\d?)-w(0|[1-9]\d?)$/.exec(values[0]);
  if (!match) return null;
  const score: Scores = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (score.some((n, i) => n > maxima[i])) return null;

  // Проверяем, что такая сумма действительно получается хотя бы при одном наборе ответов.
  function possible(step: number, remaining: Scores): boolean {
    if (step === scenarios.length) return remaining.every((n) => n === 0);
    return scenarios[step].options.some(
      ({ scores: [c, j, w] }) =>
        remaining[0] >= c &&
        remaining[1] >= j &&
        remaining[2] >= w &&
        possible(step + 1, [remaining[0] - c, remaining[1] - j, remaining[2] - w]),
    );
  }

  return possible(0, score) ? score : null;
}

export default function EthicalSimulator({ lang }: Props) {
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<'start' | number | 'result'>('start');
  const [scores, setScores] = useState<Scores>([0, 0, 0]);
  const [history, setHistory] = useState<Scores[]>([]);
  const [copied, setCopied] = useState(false);
  const [showLink, setShowLink] = useState(false);

  useEffect(() => {
    setReady(true);
    const shared = readResult(new URLSearchParams(window.location.search));
    if (shared) {
      setScores(shared);
      setStep('result');
    }
  }, []);

  function handleAnswer(optionScores: Scores) {
    const newScores: Scores = [
      scores[0] + optionScores[0],
      scores[1] + optionScores[1],
      scores[2] + optionScores[2],
    ];
    setScores(newScores);
    setHistory([...history, optionScores]);
    const nextIdx = typeof step === 'number' ? step + 1 : 0;
    if (nextIdx >= scenarios.length) {
      setStep('result');
    } else {
      setStep(nextIdx);
    }
  }

  function back() {
    if (typeof step !== 'number' || step === 0 || history.length === 0) return;
    const last = history[history.length - 1];
    setScores([scores[0] - last[0], scores[1] - last[1], scores[2] - last[2]]);
    setHistory(history.slice(0, -1));
    setStep(step - 1);
  }

  async function copyResult(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setShowLink(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowLink(true);
    }
  }

  function reset() {
    setStep('start');
    setScores([0, 0, 0]);
    setHistory([]);
    setCopied(false);
    setShowLink(false);
    const url = new URL(window.location.href);
    url.searchParams.delete('s');
    window.history.replaceState(window.history.state, '', url);
  }

  if (step === 'start') {
    return (
      <div class="simulator">
        <h1>{t('simulator.title', lang)}</h1>
        <p class="sim-subtitle">{t('simulator.subtitle', lang)}</p>
        <button class="sim-btn" disabled={!ready} aria-busy={!ready} onClick={() => setStep(0)}>
          {t(ready ? 'simulator.start' : 'simulator.loading', lang)}
        </button>
      </div>
    );
  }

  if (step === 'result') {
    const hash = `c${scores[0]}-j${scores[1]}-w${scores[2]}`;
    const shareUrl = `${window.location.origin}${window.location.pathname}?s=${hash}`;
    const pcts = scores.map((s, i) => Math.round((s / maxima[i]) * 100));

    return (
      <div class="simulator sim-result">
        <h1>{t('simulator.title', lang)}</h1>
        <p class="sim-subtitle">{t('simulator.note', lang)}</p>
        <div class="sim-scales">
          {results.map((r, i) => (
            <div class="sim-scale">
              <div class="sim-scale-label">
                {r.title[lang]} · {pcts[i]}%
              </div>
              <div class="sim-scale-bar">
                <div class="sim-scale-fill" style={`width:${pcts[i]}%`} />
              </div>
              <div class="sim-scale-text">{pcts[i] >= 60 ? r.high[lang] : r.low[lang]}</div>
            </div>
          ))}
        </div>
        <div class="sim-actions">
          <button class="sim-btn" onClick={() => copyResult(shareUrl)}>
            {copied ? t('simulator.copied', lang) : t('simulator.share', lang)}
          </button>
          <button class="sim-btn sim-btn-secondary" onClick={reset}>
            {t('simulator.retry', lang)}
          </button>
        </div>
        {showLink && (
          <input
            class="sim-share-link"
            type="text"
            readOnly
            value={shareUrl}
            aria-label={t('share.copy', lang)}
            onFocus={(e) => e.currentTarget.select()}
          />
        )}
      </div>
    );
  }

  const current = scenarios[step as number];
  const progressPct = ((step as number) / scenarios.length) * 100;
  return (
    <div class="simulator">
      <div class="sim-progress">
        {t('compass.progress', lang)
          .replace('{current}', String((step as number) + 1))
          .replace('{total}', String(scenarios.length))}
      </div>
      <div class="sim-progress-bar">
        <div class="sim-progress-fill" style={`width:${progressPct}%`} />
      </div>
      <h1>{current.title[lang]}</h1>
      <p class="sim-text">{current.text[lang]}</p>
      <details class="sim-text" key={current.id}>
        <summary>{t('simulator.consider', lang)}</summary>
        <p>{current.question[lang]}</p>
      </details>
      <div class="sim-options">
        {current.options.map((opt) => (
          <button class="sim-option" onClick={() => handleAnswer(opt.scores)}>
            {opt.label[lang]}
          </button>
        ))}
      </div>
      {(step as number) > 0 && (
        <button class="sim-btn sim-btn-secondary sim-back" onClick={back}>
          {t('simulator.back', lang)}
        </button>
      )}
    </div>
  );
}
