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
      ru: 'Сигнал об опасном продукте',
      en: 'Reporting a dangerous product',
      es: 'Cómo alertar sobre un producto peligroso',
      fr: 'Signaler un produit dangereux',
      de: 'Vor einem gefährlichen Produkt warnen',
      pt: 'Como alertar sobre um produto perigoso',
      zh: '举报有害产品',
      ar: 'الإبلاغ عن منتج ضار',
      hi: 'हानिकारक उत्पाद की सूचना',
    },
    text: {
      ru: 'Вы работаете в корпорации и обнаружили, что продукт наносит вред потребителям. Руководство игнорирует ваши предупреждения. Что вы сделаете?',
      en: 'You work at a corporation and discover that a product harms consumers. Management ignores your warnings. What do you do?',
      es: 'Descubres que un producto de la empresa donde trabajas perjudica a quienes lo usan. La dirección ha ignorado tus advertencias. ¿Qué haces?',
      fr: 'Vous travaillez dans une entreprise et découvrez qu’un produit nuit aux consommateurs. La direction ignore vos avertissements. Que faites-vous ?',
      de: 'Du entdeckst, dass ein Produkt deines Unternehmens den Menschen schadet, die es benutzen. Die Geschäftsleitung ignoriert deine Warnungen. Was tust du?',
      pt: 'Você trabalha em uma corporação e descobre que um produto prejudica os consumidores. A gerência ignora seus avisos. O que você faz?',
      zh: '你发现公司的产品会损害消费者的利益。管理层对你的警告置之不理。你会怎么做？',
      ar: 'تكتشف أن أحد منتجات الشركة التي تعمل فيها يضرّ بالمستهلكين. تتجاهل الإدارة تحذيراتك. ماذا تفعل؟',
      hi: 'आपको पता चलता है कि आपकी कंपनी के एक उत्पाद से उसका इस्तेमाल करने वालों को नुकसान हो रहा है। प्रबंधन आपकी चेतावनियाँ अनसुनी कर रहा है। आप क्या करेंगे?',
    },
    question: {
      ru: 'Если огласка раскроет имена пострадавших, кому можно безопасно передать доказательства? А если новый случай возможен уже завтра?',
      en: 'If going public would reveal the names of the people harmed, who could you safely give the evidence to? What if it could happen again tomorrow?',
      es: 'Si la difusión revelara los nombres de las víctimas, ¿a quién podrías entregar las pruebas de forma segura? ¿Y si mañana hubiera otra víctima?',
      fr: 'À qui transmettre les preuves sans risque si les rendre publiques révélait le nom des victimes ? Et si une autre personne risquait d’en pâtir dès demain ?',
      de: 'Wem kannst du die Belege gefahrlos anvertrauen, wenn bei einer Veröffentlichung die Namen der Betroffenen bekannt würden? Was, wenn schon morgen wieder jemand zu Schaden kommen könnte?',
      pt: 'A quem você poderia entregar as provas com segurança se a divulgação revelasse os nomes das vítimas? E se outra pessoa pudesse sofrer o mesmo dano já amanhã?',
      zh: '如果公开此事会暴露受害者的姓名，把证据交给谁才安全？万一明天又有人受害呢？',
      ar: 'إذا كان نشر الأدلة سيكشف أسماء المتضرّرين، فلمن يمكنك تسليمها بأمان؟ وماذا لو تكرّر الضرر غدًا؟',
      hi: 'अगर ख़बर देने से पीड़ितों के नाम उजागर हों तो प्रमाण सुरक्षित रूप से किसे सौंप सकते हैं? अगर कल ही किसी को नुकसान हो सकता हो तो?',
    },
    options: [
      {
        label: {
          ru: 'Передам информацию журналистам анонимно',
          en: 'I’ll pass the information to journalists anonymously.',
          es: 'Envío la información a la prensa de forma anónima.',
          fr: 'Je transmets les informations à la presse sans donner mon nom.',
          de: 'Ich gebe die Informationen anonym an die Presse weiter.',
          pt: 'Passo as informações à imprensa sem revelar meu nome.',
          zh: '我会匿名把消息告诉记者。',
          ar: 'سأنقل المعلومات إلى الصحفيين من دون ذكر اسمي.',
          hi: 'अपना नाम बताए बिना पत्रकारों को जानकारी दूँगा।',
        },
        scores: [3, 2, 1],
      },
      {
        label: {
          ru: 'Попробую ещё раз убедить руководство, собрав доказательства',
          en: 'I’ll gather evidence and try again to convince management.',
          es: 'Reúno pruebas e intento convencer a la dirección una vez más.',
          fr: 'Je rassemble des preuves et tente à nouveau de convaincre la direction.',
          de: 'Ich sammle Belege und versuche noch einmal, die Geschäftsleitung zu überzeugen.',
          pt: 'Reúno provas e tento convencer a direção mais uma vez.',
          zh: '我会收集证据，再试着说服管理层。',
          ar: 'سأجمع الأدلة وأحاول إقناع الإدارة مرّة أخرى.',
          hi: 'सबूत जुटाकर प्रबंधन को फिर से समझाने की कोशिश करूँगा।',
        },
        scores: [2, 1, 3],
      },
      {
        label: {
          ru: 'Сначала узнаю, как защитить семью от ответного давления',
          en: 'I’ll first find out how to protect my family from retaliation.',
          es: 'Primero averiguo cómo proteger a mi familia de represalias.',
          fr: 'Je cherche d’abord à savoir comment protéger ma famille des représailles.',
          de: 'Ich kläre zuerst, wie ich meine Familie vor Vergeltung schützen kann.',
          pt: 'Primeiro procuro saber como proteger minha família de represálias.',
          zh: '我会先弄清怎样保护家人免遭报复。',
          ar: 'سأعرف أولًا كيف أحمي أسرتي من الانتقام.',
          hi: 'पहले पता करूँगा कि अपने परिवार को बदले की कार्रवाई से कैसे बचाऊँ।',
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
      ar: 'سلاح ذاتي التشغيل',
      hi: 'स्वायत्त हथियार',
    },
    text: {
      ru: 'Вы работаете над системами ИИ. Вам предлагают двойную зарплату за разработку алгоритма для беспилотника. Он будет сам решать, применять ли смертельную силу, без участия человека.',
      en: 'You work in AI engineering. A company offers to double your salary if you develop an algorithm for a drone that would decide whether to use lethal force without human intervention.',
      es: 'Trabajas en inteligencia artificial. Te ofrecen el doble de tu sueldo por desarrollar un algoritmo para un dron que decidirá cuándo usar la fuerza letal sin intervención humana.',
      fr: 'Vous travaillez dans l’ingénierie de l’IA. On vous propose de doubler votre salaire pour concevoir un algorithme qui permettrait à un drone de décider sans intervention humaine de recourir à la force létale.',
      de: 'Du arbeitest in der KI-Entwicklung. Für das doppelte Gehalt sollst du einen Algorithmus für eine Drohne entwickeln, die ohne menschliches Zutun entscheidet, ob sie tödliche Gewalt einsetzt.',
      pt: 'Você trabalha com engenharia de IA. Oferecem o dobro do seu salário para desenvolver um algoritmo que permita a um drone decidir, sem intervenção humana, se deve usar força letal.',
      zh: '你从事人工智能工程工作。有人开出双倍工资，请你为无人机开发一种算法，让它无需人类参与就能自行决定是否使用致命武力。',
      ar: 'تعمل في هندسة الذكاء الاصطناعي. يُعرض عليك ضعف راتبك لتطوير خوارزمية لطائرة مسيّرة تقرّر وحدها، من دون تدخّل بشري، إن كانت ستستخدم القوة المميتة.',
      hi: 'आप एआई इंजीनियर हैं। आपको दोगुने वेतन पर एक ड्रोन के लिए ऐसा एल्गोरिदम बनाने का प्रस्ताव मिलता है जिससे वह किसी इंसान के दख़ल के बिना ख़ुद तय करेगा कि घातक बल का इस्तेमाल करना है या नहीं।',
    },
    question: {
      ru: 'Кто сможет остановить ошибочный удар? Аудит после события не вернёт погибшего. Изменится ли ответ, если аппарат только ищет пропавших?',
      en: 'Who could stop a mistaken strike? A review afterwards can’t bring back a life. Would your answer change if the drone only searched for missing people?',
      es: '¿Quién puede detener un ataque por error? Una auditoría posterior no devuelve la vida. ¿Y si el dron solo buscara a personas desaparecidas?',
      fr: 'Qui pourrait empêcher une frappe lancée par erreur ? Un contrôle après coup ne rendra la vie à personne. Votre réponse changerait-elle si le drone servait uniquement à retrouver des personnes disparues ?',
      de: 'Wer könnte einen irrtümlichen Angriff noch verhindern? Eine spätere Prüfung macht niemanden wieder lebendig. Würdest du anders entscheiden, wenn die Drohne nur Vermisste suchte?',
      pt: 'Quem poderia impedir um ataque por engano? Uma auditoria posterior não traz de volta quem morreu. Sua resposta mudaria se o drone só procurasse pessoas desaparecidas?',
      zh: '谁能及时阻止误击？事后审查也无法挽回逝去的生命。如果无人机只用于搜寻失踪人员，你的回答会改变吗？',
      ar: 'من يستطيع منع ضربة خاطئة؟ لن تعيد المراجعة اللاحقة مَن مات إلى الحياة. هل يتغيّر جوابك إن اقتصرت مهمّة الطائرة على البحث عن المفقودين؟',
      hi: 'ग़लती से होने वाला हमला कौन रोक सकेगा? बाद की जाँच से किसी की जान वापस नहीं आती। अगर ड्रोन सिर्फ़ लापता लोगों को ढूँढ़ता तो क्या आपका जवाब बदलता?',
    },
    options: [
      {
        label: {
          ru: 'Откажусь. Человек должен иметь возможность остановить удар',
          en: 'I’ll decline. A person must be able to stop the strike.',
          es: 'Me niego. Una persona debe poder detener el ataque.',
          fr: 'Je refuse. Un être humain doit pouvoir arrêter la frappe.',
          de: 'Ich lehne ab. Ein Mensch muss den Angriff stoppen können.',
          pt: 'Recuso. Uma pessoa precisa poder interromper o ataque.',
          zh: '我会拒绝。人必须能叫停攻击。',
          ar: 'سأرفض. يجب أن يكون بوسع إنسان إيقاف الضربة.',
          hi: 'मना करूँगा। किसी इंसान के पास हमला रोकने की क्षमता होनी चाहिए।',
        },
        scores: [1, 3, 2],
      },
      {
        label: {
          ru: 'Соглашусь, но потребую аудит безопасности',
          en: 'I’ll accept on condition that there’s a safety audit.',
          es: 'Acepto, pero exijo una auditoría de seguridad.',
          fr: 'J’accepte à condition qu’un audit de sécurité soit réalisé.',
          de: 'Ich nehme an, verlange aber eine Sicherheitsprüfung.',
          pt: 'Aceito, mas exijo uma auditoria de segurança.',
          zh: '我会接受，但要求进行安全审查。',
          ar: 'سأقبل بشرط إجراء تدقيق في سلامة النظام.',
          hi: 'मंज़ूर करूँगा, पर सुरक्षा की जाँच की शर्त रखूँगा।',
        },
        scores: [1, 1, 1],
      },
      {
        label: {
          ru: 'Соглашусь. Для меня это просто работа.',
          en: 'I’ll accept. It’s just a job.',
          es: 'Acepto. Al fin y al cabo, es un trabajo.',
          fr: 'J’accepte. Pour moi, c’est juste un travail.',
          de: 'Ich nehme an. Für mich ist es einfach ein Job.',
          pt: 'Aceito. Para mim, é só um trabalho.',
          zh: '我会接受。这对我来说只是一份工作。',
          ar: 'سأقبل. إنّه مجرّد عمل بالنسبة إليّ.',
          hi: 'मंज़ूर करूँगा। मेरे लिए यह बस एक नौकरी है।',
        },
        scores: [0, 0, 0],
      },
    ],
  },
  {
    id: 'migrant',
    title: {
      ru: 'Семья на пороге',
      en: 'A family at the door',
      es: 'Una familia a tu puerta',
      fr: 'Une famille à votre porte',
      de: 'Eine Familie vor der Tür',
      pt: 'Uma família à porta',
      zh: '门外的一家人',
      ar: 'أسرة على الباب',
      hi: 'दरवाज़े पर एक परिवार',
    },
    text: {
      ru: 'Зимней ночью семья с ребёнком просит пустить их погреться. Вы снимаете комнату, и хозяин грозит выселением за ночных гостей. Вы ещё не знаете, где есть свободное место в приюте.',
      en: 'On a winter night a family with a child asks to come in from the cold. You rent a room. Your landlord threatens eviction for overnight guests. You don’t yet know of a shelter with room.',
      es: 'Una noche de invierno una familia con un menor pide entrar en calor. Alquilas una habitación y el dueño amenaza con echarte si alguien pasa allí la noche. No sabes si quedan plazas en un albergue.',
      fr: 'Une nuit d’hiver, une famille avec un enfant demande à entrer pour se réchauffer. Vous louez une chambre et le propriétaire menace de vous expulser si quelqu’un passe la nuit chez vous. Vous ignorez encore où trouver des places dans un centre d’hébergement.',
      de: 'In einer Winternacht bittet eine Familie mit einem Kind darum, sich bei dir aufzuwärmen. Du wohnst zur Miete in einem Zimmer. Dein Vermieter droht dir zu kündigen, falls jemand bei dir übernachtet. Du weißt noch nicht, welche Notunterkunft Platz hat.',
      pt: 'Numa noite de inverno, uma família com uma criança pede para entrar e se aquecer. Você aluga um quarto e o proprietário ameaça despejar você se alguém passar a noite aí. Você ainda não sabe que abrigo tem vagas.',
      zh: '一个冬夜，一家人带着孩子来敲门，想进屋暖和一下。你租了一间房，房东说只要有人留宿就把你赶走。你还不知道哪家收容机构有空位。',
      ar: 'في ليلة شتوية تطلب أسرة معها طفل أن تدخل لتدفأ. تسكن في غرفة مستأجرة، وقد هدّدك المالك بالطرد إن بات عندك ضيوف. ولا تعرف بعد أيّ مأوى فيه مكان شاغر.',
      hi: 'सर्दी की रात में एक परिवार बच्चे के साथ भीतर आकर ठंड से राहत पाने की विनती करता है। आप किराए के कमरे में रहते हैं। मकान मालिक ने रात में मेहमान ठहराने पर आपको निकालने की धमकी दी है। अभी आपको नहीं पता कि किस आश्रय में जगह है।',
    },
    question: {
      ru: 'Сколько времени ждать помощи на морозе? Кто уточнит у семьи, какое место безопасно для неё?',
      en: 'How long can they wait for help in the cold? Who will ask the family where they would feel safe?',
      es: '¿Cuánto tiempo pueden esperar ayuda a la intemperie? ¿Quién preguntará a la familia dónde se siente segura?',
      fr: 'Combien de temps cette famille peut-elle attendre de l’aide dans le froid ? Qui lui demandera où elle se sentirait en sécurité ?',
      de: 'Wie lange kann die Familie in der Kälte auf Hilfe warten? Wer fragt sie, wo sie sich sicher fühlen würde?',
      pt: 'Quanto tempo a família pode esperar por ajuda no frio? Quem vai perguntar onde ela se sentiria segura?',
      zh: '一家人能在严寒中等多久？谁会问问他们哪里才安全？',
      ar: 'كم تستطيع الأسرة الانتظار في البرد حتى تصل المساعدة؟ ومن سيسألها عن المكان الذي تشعر فيه بالأمان؟',
      hi: 'परिवार इस ठंड में मदद का कितनी देर इंतज़ार कर सकता है? उनसे कौन पूछेगा कि वे कहाँ सुरक्षित महसूस करेंगे?',
    },
    options: [
      {
        label: {
          ru: 'Пущу их погреться и вместе поищем ночлег',
          en: 'I’ll invite them in to warm up. Together we’ll look for somewhere they can stay tonight.',
          es: 'Los dejo entrar en calor mientras buscamos alojamiento.',
          fr: 'Je les laisse entrer se réchauffer et nous cherchons ensemble où ils pourront passer la nuit.',
          de: 'Ich lasse sie zum Aufwärmen herein. Gemeinsam suchen wir nach einer Unterkunft für die Nacht.',
          pt: 'Deixo a família entrar para se aquecer e buscamos juntos onde passar a noite.',
          zh: '我会请他们进屋取暖，一起找个能过夜的地方。',
          ar: 'سأُدخلهم ليدفؤوا ونبحث معًا عن مكان يبيتون فيه.',
          hi: 'उन्हें भीतर बुलाऊँगा ताकि वे ठंड से बच सकें। हम मिलकर रात के लिए ठिकाना ढूँढ़ेंगे।',
        },
        scores: [3, 0, 1],
      },
      {
        label: {
          ru: 'Позвоню в социальную службу и дам семье тёплые вещи.',
          en: 'I’ll call social services and give the family warm clothes.',
          es: 'Llamo a los servicios sociales y doy ropa de abrigo a la familia.',
          fr: 'J’appelle les services sociaux et donne des vêtements chauds à la famille.',
          de: 'Ich rufe den Sozialdienst an und gebe der Familie warme Kleidung.',
          pt: 'Ligo para o serviço de assistência social e dou agasalhos à família.',
          zh: '我会联系社会服务机构，给这家人送些保暖衣物。',
          ar: 'سأتصل بالخدمات الاجتماعية وأعطي الأسرة ملابس دافئة.',
          hi: 'सामाजिक सेवा विभाग को फ़ोन करूँगा और परिवार को गर्म कपड़े दूँगा।',
        },
        scores: [2, 2, 2],
      },
      {
        label: {
          ru: 'Попрошу соседей помочь найти тёплое место',
          en: 'I’ll ask neighbors to help find somewhere warm.',
          es: 'Pido ayuda al vecindario para buscar un lugar cálido.',
          fr: 'Je demande aux voisins de m’aider à trouver un endroit au chaud.',
          de: 'Ich bitte die Nachbarn, bei der Suche nach einem warmen Ort zu helfen.',
          pt: 'Peço ajuda aos vizinhos para encontrar um lugar aquecido.',
          zh: '我会请邻居帮忙找个暖和的地方。',
          ar: 'سأطلب من الجيران المساعدة في إيجاد مكان دافئ.',
          hi: 'पड़ोसियों से कहूँगा कि वे कोई गर्म जगह खोजने में मदद करें।',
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
      zh: '一笔遗产',
      ar: 'الميراث',
      hi: 'विरासत',
    },
    text: {
      ru: 'Вы получили наследство. Одна компания предлагает вложиться в очистку воды, другая в добычу нефти. Вторая обещает быстрее вернуть деньги. Оба прогноза могут оказаться ошибочными.',
      en: 'You inherit money. One company offers an investment in water treatment, another in oil extraction. The second promises a quicker return. Both forecasts could be wrong.',
      es: 'La herencia te permite invertir en una empresa de depuración de agua o en otra de extracción de petróleo. La segunda promete que recuperarás tu dinero antes. Las dos previsiones pueden fallar.',
      fr: 'Vous héritez d’argent. Une entreprise vous propose d’investir dans le traitement de l’eau, une autre dans l’extraction de pétrole. La seconde promet que vous récupérerez votre argent plus vite. Les deux prévisions peuvent être fausses.',
      de: 'Du erbst Geld. Ein Unternehmen bietet dir an, in die Wasseraufbereitung zu investieren, ein anderes in die Ölförderung. Das zweite verspricht, dass du dein Geld schneller zurückbekommst. Beide Prognosen können falsch sein.',
      pt: 'Você recebe uma herança. Uma empresa propõe investir no tratamento de água, outra na extração de petróleo. A segunda promete que você vai recuperar o dinheiro mais rápido. As duas previsões podem estar erradas.',
      zh: '你继承了一笔钱。一家公司请你投资水处理，另一家请你投资石油开采。后者承诺能更快收回本金。两家的预测都可能有误。',
      ar: 'ورثت مبلغًا من المال. تعرض عليك شركة الاستثمار في معالجة المياه وأخرى في استخراج النفط. تعدك الثانية باسترداد مالك في وقت أقصر. وقد تخطئ الشركتان في تقديراتهما.',
      hi: 'आपको विरासत में कुछ पैसे मिले हैं। एक कंपनी पानी साफ़ करने के काम में निवेश का प्रस्ताव देती है और दूसरी तेल निकालने के काम में। दूसरी का वादा है कि पैसा जल्दी वापस मिलेगा। दोनों के अनुमान ग़लत हो सकते हैं।',
    },
    question: {
      ru: 'Кто проверил обещания компаний? Как изменится решение, если вам нужно содержать близкого или если экологический вред необратим?',
      en: 'Who verified the companies’ claims? How would your choice change if you had to support a loved one, or if the environmental harm were irreversible?',
      es: '¿Quién comprobó las promesas de las empresas? ¿Cómo cambiaría tu decisión si tuvieras que mantener a un ser querido o si el daño ambiental fuera irreversible?',
      fr: 'Qui a vérifié les promesses des entreprises ? Votre décision changerait-elle si vous deviez subvenir aux besoins d’un proche ou si les dégâts écologiques étaient irréversibles ?',
      de: 'Wer hat die Versprechen der Firmen geprüft? Wie würdest du entscheiden, wenn du für einen Angehörigen sorgen müsstest oder ein Umweltschaden nicht mehr rückgängig zu machen wäre?',
      pt: 'Quem verificou as promessas das empresas? Como sua decisão mudaria se você precisasse sustentar alguém próximo ou se o dano ambiental fosse irreversível?',
      zh: '谁核实过两家公司的承诺？如果你要养家，或者环境损害不可逆转，你的决定会有什么不同？',
      ar: 'من تحقّق من وعود الشركتين؟ كيف يتغيّر قرارك لو كنت تعيل شخصًا عزيزًا عليك أو لو كان الضرر البيئي غير قابل للإصلاح؟',
      hi: 'कंपनियों के वादे किसने जाँचे? अगर आपको किसी अपने का ख़र्च उठाना हो या पर्यावरण को होने वाले नुकसान की भरपाई संभव न हो तो आपका फ़ैसला कैसे बदलेगा?',
    },
    options: [
      {
        label: {
          ru: 'Выберу очистку воды с расчётом на будущие поколения',
          en: 'I’ll choose water treatment with future generations in mind.',
          es: 'Elijo depurar el agua pensando en generaciones futuras.',
          fr: 'Je choisis le traitement de l’eau en pensant aux générations futures.',
          de: 'Mit Blick auf künftige Generationen wähle ich die Wasseraufbereitung.',
          pt: 'Escolho o tratamento de água pensando nas próximas gerações.',
          zh: '为了子孙后代，我会选择水处理。',
          ar: 'سأختار معالجة المياه مراعاةً للأجيال المقبلة.',
          hi: 'आने वाली पीढ़ियों की ख़ातिर पानी साफ़ करने वाली कंपनी चुनूँगा।',
        },
        scores: [2, 1, 3],
      },
      {
        label: {
          ru: 'Вложу половину в очистку воды, половину в добычу нефти.',
          en: 'I’ll invest half in each company.',
          es: 'Invierto la mitad en cada empresa.',
          fr: 'J’investis la moitié dans chaque entreprise.',
          de: 'Ich investiere je die Hälfte in beide Unternehmen.',
          pt: 'Invisto metade em cada empresa.',
          zh: '我会在两家公司各投一半。',
          ar: 'سأستثمر نصف المال في كلّ شركة.',
          hi: 'आधा पैसा जल शोधन में और आधा तेल में लगाऊँगा।',
        },
        scores: [1, 2, 2],
      },
      {
        label: {
          ru: 'Вложу в нефть. Деньги нужны сейчас.',
          en: 'I’ll invest in oil. I need the money now.',
          es: 'Invierto en petróleo. Necesito el dinero cuanto antes.',
          fr: 'J’investis dans le pétrole. J’ai besoin d’argent tout de suite.',
          de: 'Ich investiere in Erdöl. Ich brauche das Geld jetzt.',
          pt: 'Invisto em petróleo. Preciso do dinheiro agora.',
          zh: '我会投资石油开采。我现在就需要钱。',
          ar: 'سأستثمر في النفط. أحتاج إلى المال الآن.',
          hi: 'तेल में निवेश करूँगा। मुझे अभी पैसे चाहिए।',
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
      es: 'Vigilancia del personal',
      fr: 'Surveillance',
      de: 'Überwachung',
      pt: 'Vigilância',
      zh: '监控员工',
      ar: 'المراقبة',
      hi: 'निगरानी',
    },
    text: {
      ru: 'Завод предлагает вашей команде контракт на круглосуточную слежку за сотрудниками, в том числе дома. Директор вашей фирмы рассчитывает спасти 200 рабочих мест благодаря этому заказу.',
      en: 'A factory wants your team to track its workers around the clock, even at home. Your director hopes the contract will save 200 jobs at your company.',
      es: 'Una fábrica propone a tu equipo vigilar a su plantilla a todas horas, incluso en casa. La dirección de tu empresa espera salvar 200 empleos con el contrato.',
      fr: 'Une usine propose à votre équipe un contrat pour surveiller son personnel jour et nuit, même à la maison. Votre direction espère ainsi sauver 200 emplois dans votre entreprise.',
      de: 'Eine Fabrik will dein Team damit beauftragen, die Beschäftigten rund um die Uhr zu überwachen, sogar zu Hause. Die Leitung deiner Firma hofft, damit 200 Arbeitsplätze zu retten.',
      pt: 'Uma fábrica quer contratar sua equipe para vigiar os funcionários da fábrica dia e noite, até em casa. A direção da sua empresa espera salvar 200 empregos com o contrato.',
      zh: '一家工厂想委托你的团队全天监控厂里的员工，连他们在家时也不例外。你所在公司的负责人希望靠这份合同保住公司的200个工作岗位。',
      ar: 'يعرض مصنع على فريقك عقدًا لمراقبة موظّفيه على مدار الساعة، حتى في منازلهم. يأمل مدير شركتك أن يحافظ بهذا العقد على 200 وظيفة فيها.',
      hi: 'एक कारखाना आपकी टीम को अपने कर्मचारियों की चौबीसों घंटे निगरानी का ठेका देना चाहता है, यहाँ तक कि उनके घर पर भी। आपकी कंपनी के निदेशक को उम्मीद है कि इससे कंपनी में 200 नौकरियाँ बच जाएँगी।',
    },
    question: {
      ru: 'Кого будут отслеживать? Кто вправе отключить наблюдение и удалить записи? Сравните цену отказа для работников и цену ошибки для тех, за кем следят.',
      en: 'Who would be watched? Who has the right to stop the surveillance and erase the recordings? Weigh what refusing could cost your colleagues against what a mistake could cost the people under surveillance.',
      es: '¿A quién se vigilará? ¿Quién tiene derecho a detener la vigilancia y borrar las grabaciones? Compara lo que supondría rechazar el contrato para tus colegas con lo que supondría un error para las personas vigiladas.',
      fr: 'Qui sera surveillé ? Qui a le droit d’arrêter la surveillance et d’effacer les enregistrements ? Comparez les conséquences d’un refus pour vos collègues et celles d’une erreur pour les personnes surveillées.',
      de: 'Wer wird überwacht? Wer darf die Überwachung abschalten und die Aufzeichnungen löschen? Was würde eine Absage für deine Kollegen bedeuten und was ein Fehler für die Überwachten?',
      pt: 'Quem será vigiado? Quem tem o direito de suspender a vigilância e apagar os registros? Compare o custo de uma recusa para seus colegas com o de um erro para as pessoas vigiadas.',
      zh: '哪些人会受到监控？谁有权停止监控、删除记录？想一想，拒绝合同会让同事付出什么代价？监控出错又会让被监控的人付出什么代价？',
      ar: 'مَن سيخضع للمراقبة؟ ومَن يحقّ له إيقافها وحذف التسجيلات؟ قارن ما قد يتحمّله زملاؤك إن رفضت العقد بما قد يتحمّله الخاضعون للمراقبة إن وقع خطأ.',
      hi: 'किसकी निगरानी होगी? उसे रोकने और रिकॉर्ड मिटाने का अधिकार किसे है? ठेका ठुकराने की क़ीमत आपके साथियों को चुकानी पड़ सकती है। अगर निगरानी में ग़लती हुई तो जिनकी निगरानी हो रही है उन्हें क्या क़ीमत चुकानी पड़ेगी? दोनों की तुलना करें।',
    },
    options: [
      {
        label: {
          ru: 'Откажусь из-за вмешательства в частную жизнь',
          en: 'I’ll decline because it invades people’s privacy.',
          es: 'Me niego por la invasión de la intimidad.',
          fr: 'Je refuse, car cette surveillance porte atteinte à la vie privée.',
          de: 'Ich lehne ab, weil die Überwachung in die Privatsphäre eingreift.',
          pt: 'Recuso porque a vigilância invade a privacidade das pessoas.',
          zh: '我会拒绝，因为这侵犯了个人隐私。',
          ar: 'سأرفض لأن المراقبة تنتهك خصوصية الناس.',
          hi: 'मना करूँगा क्योंकि इससे लोगों की निजता भंग होती है।',
        },
        scores: [1, 3, 2],
      },
      {
        label: {
          ru: 'Приму, но встрою ограничения и публичный аудит',
          en: 'I’ll accept, but I’ll include limits and a public audit.',
          es: 'Acepto, pero establezco límites y exijo una auditoría pública.',
          fr: 'J’accepte, mais je prévois des limites et un audit public.',
          de: 'Ich nehme an, lege aber Grenzen und eine öffentliche Prüfung fest.',
          pt: 'Aceito, mas incluo limites e uma auditoria pública no contrato.',
          zh: '我会接受，但要设置限制，并安排公开审查。',
          ar: 'سأقبل بشرط وضع قيود وإجراء تدقيق علني.',
          hi: 'मंज़ूर करूँगा, पर निगरानी की सीमाएँ तय करूँगा और सार्वजनिक जाँच की व्यवस्था रखूँगा।',
        },
        scores: [1, 2, 3],
      },
      {
        label: {
          ru: 'Приму. Важнее сохранить рабочие места.',
          en: 'I’ll accept. Saving jobs matters more to me.',
          es: 'Acepto. Mi prioridad es salvar los empleos.',
          fr: 'J’accepte. Sauver les emplois compte davantage à mes yeux.',
          de: 'Ich nehme an. Mir ist wichtiger, die Arbeitsplätze zu erhalten.',
          pt: 'Aceito. Para mim, preservar os empregos é mais importante.',
          zh: '我会接受。我更看重保住工作岗位。',
          ar: 'سأقبل. الحفاظ على الوظائف أهمّ عندي.',
          hi: 'मंज़ूर करूँगा। मेरे लिए नौकरियाँ बचाना ज़्यादा ज़रूरी है।',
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
      pt: 'Uma verdade difícil',
      zh: '难以启齿的真相',
      ar: 'الحقيقة القاسية',
      hi: 'कठिन सत्य',
    },
    text: {
      ru: 'Друг обнаружил ошибку в своей работе и просит вас молчать. Из-за ошибки коллегам могут не заплатить за месяц. Друг боится увольнения.',
      en: 'A friend finds an error in his work and asks you to stay quiet. Colleagues could lose a month’s pay. Your friend fears losing his job.',
      es: 'Un amigo descubre un error en su trabajo y te pide silencio. Sus compañeros podrían perder un mes de sueldo. Tu amigo teme perder el empleo.',
      fr: 'Un ami découvre une erreur dans son travail et vous demande de garder le silence. Ses collègues risquent de perdre un mois de salaire. Votre ami craint d’être licencié.',
      de: 'Ein Freund bemerkt einen Fehler in seiner Arbeit und bittet dich zu schweigen. Kollegen könnten dadurch einen Monatslohn verlieren. Dein Freund hat Angst vor der Kündigung.',
      pt: 'Um amigo encontra um erro em seu trabalho e pede que você fique quieto. Os colegas poderiam perder o salário de um mês. Seu amigo teme perder o emprego.',
      zh: '朋友发现自己工作出了差错，求你别说出去。这件事可能导致同事们拿不到一个月的工资。朋友担心自己会被解雇。',
      ar: 'اكتشف صديق لك خطأً في عمله وطلب منك أن تسكت عنه. قد يُحرَم زملاؤه بسبب الخطأ من راتب شهر كامل. وصديقك يخشى أن يُفصل.',
      hi: 'एक दोस्त को अपने काम में ग़लती नज़र आती है। वह आपसे चुप रहने को कहता है। इस ग़लती से सहकर्मियों का एक महीने का वेतन रुक सकता है। दोस्त को नौकरी जाने का डर है।',
    },
    question: {
      ru: 'Можно ли исправить ошибку без огласки? Что изменится, если из-за молчания обвинят другого человека?',
      en: 'Can the mistake be fixed privately? What if silence leads to someone else taking the blame?',
      es: '¿Se puede corregir el error en privado? ¿Y si el silencio hace que culpen a otra persona?',
      fr: 'Peut-on corriger l’erreur discrètement ? Que se passerait-il si votre silence faisait accuser quelqu’un d’autre ?',
      de: 'Lässt sich der Fehler beheben, ohne ihn öffentlich zu machen? Was ändert sich, wenn wegen deines Schweigens jemand anderem die Schuld gegeben wird?',
      pt: 'Dá para corrigir o erro sem tornar o caso público? O que mudaria se o seu silêncio levasse outra pessoa a ser acusada?',
      zh: '能不能在不公开这件事的情况下纠正错误？如果你保持沉默，别人却因此受到指责呢？',
      ar: 'هل يمكن تصحيح الخطأ دون إعلانه؟ ماذا لو اتُّهم شخص آخر بسبب سكوتك؟',
      hi: 'क्या बात सार्वजनिक किए बिना ग़लती सुधारी जा सकती है? अगर आपकी चुप्पी के कारण किसी और पर इल्ज़ाम लगे तो क्या बदलेगा?',
    },
    options: [
      {
        label: {
          ru: 'Поговорю с другом и постараюсь убедить его самому рассказать об ошибке.',
          en: 'I’ll talk to my friend and urge him to report his own mistake.',
          es: 'Hablo con mi amigo para convencerlo de que sea él quien lo cuente.',
          fr: 'Je parle à mon ami pour le convaincre de signaler lui-même son erreur.',
          de: 'Ich rede mit meinem Freund und versuche ihn zu überzeugen, den Fehler selbst zu melden.',
          pt: 'Converso com meu amigo e tento convencê-lo a contar o que aconteceu.',
          zh: '我会和朋友谈谈，劝他主动说明自己的错误。',
          ar: 'سأتحدّث مع صديقي وأحاول إقناعه بأن يبلغ بنفسه عن خطئه.',
          hi: 'दोस्त से बात करके उसे समझाऊँगा कि वह ख़ुद अपनी ग़लती के बारे में बताए।',
        },
        scores: [2, 2, 3],
      },
      {
        label: {
          ru: 'Сохраню тайну. Для меня важнее дружба.',
          en: 'I’ll keep the secret. Our friendship matters more to me.',
          es: 'Guardo el secreto. Para mí pesa más nuestra amistad.',
          fr: 'Je garde le secret. Notre amitié compte davantage à mes yeux.',
          de: 'Ich schweige. Unsere Freundschaft ist mir wichtiger.',
          pt: 'Guardo o segredo. Para mim, a amizade é mais importante.',
          zh: '我会保守秘密。对我来说，友谊更重要。',
          ar: 'سأحفظ السرّ. صداقتنا أهمّ عندي.',
          hi: 'राज़ रखूँगा। मेरे लिए दोस्ती ज़्यादा अहम है।',
        },
        scores: [2, 0, 1],
      },
      {
        label: {
          ru: 'Сообщу об ошибке анонимно.',
          en: 'I’ll report the mistake anonymously.',
          es: 'Informo del error de forma anónima.',
          fr: 'Je signale l’erreur anonymement.',
          de: 'Ich melde den Fehler anonym.',
          pt: 'Comunico o erro sem revelar meu nome.',
          zh: '我会匿名报告这项错误。',
          ar: 'سأبلغ عن الخطأ من دون ذكر اسمي.',
          hi: 'अपना नाम बताए बिना ग़लती की सूचना दूँगा।',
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
      en: 'Did anyone ask whether the people involved wanted that particular kind of help?',
      es: '¿Preguntaste si hacía falta justo la ayuda que ofrecías?',
      fr: 'A-t-on demandé aux personnes concernées si c’était bien cette aide qu’elles souhaitaient ?',
      de: 'Hat jemand gefragt, ob die angebotene Hilfe wirklich erwünscht war?',
      pt: 'Alguém perguntou se a pessoa queria justamente o tipo de ajuda oferecido?',
      zh: '有人问过对方是否需要这种帮助吗？',
      ar: 'هل سأل أحد المعنيّين إن كانوا يحتاجون إلى هذا النوع من المساعدة بالذات؟',
      hi: 'क्या किसी ने पूछा कि जिस तरह की मदद की पेशकश की गई, ज़रूरत भी उसी की थी या नहीं?',
    },
    low: {
      ru: 'Можно ли защитить уязвимого человека, сохранив правило?',
      en: 'Can you protect someone at risk while keeping the rule?',
      es: '¿Puedes proteger a quien está en riesgo y mantener la norma?',
      fr: 'Pouvez-vous protéger une personne vulnérable tout en respectant la règle ?',
      de: 'Kannst du einen gefährdeten Menschen schützen und dabei die Regel einhalten?',
      pt: 'Você pode proteger alguém em risco, mantendo a regra?',
      zh: '你能在遵守规则的同时保护身处险境的人吗？',
      ar: 'هل يمكنك حماية شخص معرّض للخطر مع الالتزام بالقاعدة؟',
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
      de: 'Gerechtigkeit',
      pt: 'Justiça',
      zh: '正义',
      ar: 'العدالة',
      hi: 'न्याय',
    },
    high: {
      ru: 'Какая защита нужна тому, кто открыто заявит о нарушении?',
      en: 'What protection does someone who reports wrongdoing publicly need?',
      es: '¿Qué protección necesita quien denuncia públicamente una infracción?',
      fr: 'De quelle protection a besoin la personne qui signale publiquement une infraction ?',
      de: 'Welchen Schutz braucht jemand, der einen Verstoß öffentlich meldet?',
      pt: 'De que proteção precisa quem denuncia publicamente uma irregularidade?',
      zh: '公开举报违规行为的人需要什么保护？',
      ar: 'ما الحماية التي يحتاج إليها من يُبلغ علنًا عن انتهاك؟',
      hi: 'खुले तौर पर किसी उल्लंघन की सूचना देने वाले को कैसी सुरक्षा चाहिए?',
    },
    low: {
      ru: 'Кто оплатит чужое молчание?',
      en: 'Who pays the price for someone else’s silence?',
      es: '¿Quién paga el precio del silencio ajeno?',
      fr: 'Qui paie le prix du silence des autres ?',
      de: 'Wer zahlt den Preis dafür, dass ein anderer schweigt?',
      pt: 'Quem paga o preço pelo silêncio de outra pessoa?',
      zh: '谁在为别人的沉默付出代价？',
      ar: 'من يدفع ثمن صمت غيره؟',
      hi: 'किसी और की चुप्पी की क़ीमत कौन चुकाता है?',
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
      fr: 'Qu’est-ce qui risque de mal tourner pendant que vous vérifiez les détails ?',
      de: 'Was könnte schiefgehen, während du die Einzelheiten prüfst?',
      pt: 'O que pode dar errado enquanto você verifica os detalhes?',
      zh: '你核实细节的这段时间里，可能出什么问题？',
      ar: 'ما الذي قد يسوء ريثما تتأكّد من التفاصيل؟',
      hi: 'जब तक आप ब्योरे की जाँच करेंगे, तब तक क्या गड़बड़ हो सकती है?',
    },
    low: {
      ru: 'Какую деталь вы бы уточнили до решения?',
      en: 'Which detail would you check before deciding?',
      es: '¿Qué dato verificarías antes de decidir?',
      fr: 'Quel détail vérifieriez-vous avant de décider ?',
      de: 'Welche Einzelheit würdest du vor deiner Entscheidung prüfen?',
      pt: 'Que detalhe você verificaria antes de decidir?',
      zh: '作决定之前，你会先核实哪个细节？',
      ar: 'أي تفاصيل ستتحقق منها قبل اتخاذ قرارك؟',
      hi: 'फ़ैसला करने से पहले आप कौन-सी बात जाँचेंगे?',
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
    // Фрагмент не попадает в HTTP-запрос. Прежние ссылки с ?s= всё ещё читаются.
    function showShared() {
      const url = new URL(window.location.href);
      const fragment = new URLSearchParams(url.hash.slice(1));
      const fromHash = url.hash.startsWith('#s=');
      if (fromHash && url.searchParams.has('s')) return;
      const source = fromHash ? fragment : url.searchParams;
      const shared = readResult(source);
      if (!shared) return;
      if (!fromHash) {
        url.hash = 's=' + source.get('s');
        url.searchParams.delete('s');
        url.pathname = url.pathname.replace(/\/index\.html$/, '/');
        window.history.replaceState(window.history.state, '', url);
      }
      setHistory([]);
      setShowLink(false);
      setCopied(false);
      setScores(shared);
      setStep('result');
    }
    showShared();
    window.addEventListener('hashchange', showShared);
    return () => window.removeEventListener('hashchange', showShared);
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

  function changeAnswer(index: number, option: Scores) {
    const previous = history[index];
    if (previous === option) return;
    setHistory(history.map((answer, i) => i === index ? option : answer));
    setScores([
      scores[0] - previous[0] + option[0],
      scores[1] - previous[1] + option[1],
      scores[2] - previous[2] + option[2],
    ]);
    setCopied(false);
    setShowLink(false);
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
    if (url.hash.startsWith('#s=')) url.hash = '';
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
    const pagePath = window.location.pathname.replace(/\/index\.html$/, '/');
    const shareUrl = `${window.location.origin}${pagePath}#s=${hash}`;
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
        {/* Сравнивать можно только свои ответы, пока они хранятся в памяти вкладки. */}
        {history.length === scenarios.length && (
          <details class="sim-compare">
            <summary>{t('simulator.compare', lang)}</summary>
            {scenarios.map((scenario, i) => (
              <details key={scenario.id} class="sim-revise">
                <summary>{scenario.title[lang]}</summary>
                <p>{scenario.text[lang]}</p>
                <fieldset>
                  <legend>{scenario.question[lang]}</legend>
                  {scenario.options.map((option, j) => (
                    <label key={j}>
                      <input
                        type="radio"
                        name={scenario.id}
                        checked={history[i] === option.scores}
                        onChange={() => changeAnswer(i, option.scores)}
                      />
                      {option.label[lang]}
                    </label>
                  ))}
                </fieldset>
              </details>
            ))}
            <output class="sim-comparison" aria-live="polite">
              {results.map((r, i) => <span key={r.id}>{r.title[lang]} {pcts[i]}%</span>)}
            </output>
          </details>
        )}
        <p class="sim-privacy">{t('simulator.privacy', lang)}</p>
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
