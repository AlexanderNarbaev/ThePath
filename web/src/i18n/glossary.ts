import type { Lang } from '@/constants';

type Entry = { term: string; definition: string };

export const terms: Record<Lang, Entry>[] = [
  {
    ru: {
      term: 'Сознающий узел',
      definition:
        'Поэтическое обозначение человека как центра восприятия, выбора и действия. Не утверждает наличие души и не требует метафизических допущений.',
    },
    en: {
      term: 'Conscious Node',
      definition:
        'A poetic name for a person as someone who perceives, chooses and acts. The image leaves the question of the soul open and requires no metaphysical assumptions.',
    },
    es: {
      term: 'Nodo consciente',
      definition:
        'Nombre poético que la Espiral da a cada persona por su capacidad de percibir, elegir y actuar. No presupone que exista o deje de existir el alma ni requiere una postura metafísica.',
    },
    fr: {
      term: 'Nœud conscient',
      definition:
        'Image poétique de la personne comme centre de perception, de décision et d’action. Elle laisse ouverte la question de l’existence de l’âme et ne suppose aucune croyance métaphysique.',
    },
    de: {
      term: 'Bewusster Knoten',
      definition:
        'Ein poetisches Bild für den Menschen als Mittelpunkt von Wahrnehmung, Entscheidung und Handeln. Es lässt offen, ob es eine Seele gibt, und setzt keine metaphysischen Annahmen voraus.',
    },
    pt: {
      term: 'Nó consciente',
      definition:
        'Uma designação poética do ser humano como centro de percepção, escolha e ação. Não afirma a presença de uma alma e não requer pressupostos metafísicos.',
    },
    zh: {
      term: '意识节点',
      definition: '把人比作感知、选择和行动的中心。这是一个诗意的比喻，无须假定灵魂存在，也不以任何形而上学观点为前提。',
    },
    ar: {
      term: 'عقدة واعية',
      definition:
        'تعبير شعري عن الإنسان بوصفه مركزًا للإدراك والاختيار والفعل. يترك مسألة وجود الروح مفتوحة ولا يتطلّب أيّ افتراضات ميتافيزيقية.',
    },
    hi: {
      term: 'चेतन बिंदु',
      definition:
        'मनुष्य को अनुभव, चुनाव और कर्म का केंद्र मानने का एक काव्यात्मक ढंग। इससे आत्मा के अस्तित्व का दावा नहीं किया जाता और इसके लिए किसी तत्त्वमीमांसा को मानना ज़रूरी नहीं।',
    },
  },
  {
    ru: {
      term: 'Энтропия',
      definition:
        'В мифе Спирали так описана тенденция к упрощению, охлаждению и распаду. У неё нет злого умысла. В образе вечного танца ей противостоит сознание.',
    },
    en: {
      term: 'Entropy',
      definition:
        'In the Spiral’s myth, things tend to grow simpler, cool down and fall apart. Entropy has no ill intent. The story pictures consciousness resisting it in an endless dance.',
    },
    es: {
      term: 'Entropía',
      definition:
        'En el mito de la Espiral, es la tendencia de las cosas a simplificarse, enfriarse y desintegrarse. La entropía no tiene malas intenciones. La conciencia se le opone en una danza sin fin.',
    },
    fr: {
      term: 'Entropie',
      definition:
        'Dans le mythe de la Spirale, l’entropie désigne la tendance des choses à se simplifier, à se refroidir et à se désagréger. Elle n’a aucune intention malveillante. La conscience lui résiste dans une danse sans fin.',
    },
    de: {
      term: 'Entropie',
      definition:
        'Im Mythos der Spirale steht Entropie für die Tendenz der Dinge, einfacher zu werden, abzukühlen und zu zerfallen. Sie verfolgt keine böse Absicht. Im Bild des ewigen Tanzes wirkt ihr das Bewusstsein entgegen.',
    },
    pt: {
      term: 'Entropia',
      definition:
        'No mito da Espiral, a entropia é a tendência das coisas a se simplificar, esfriar e se desfazer. Não há maldade nisso. A imagem de uma dança sem fim representa a resistência da consciência a essa tendência.',
    },
    zh: {
      term: '熵',
      definition:
        '在螺旋神话中，熵象征事物趋于简单、冷却和瓦解的倾向。熵没有恶意。神话把意识与熵的抗衡比作一场永不停息的舞蹈。',
    },
    ar: {
      term: 'الإنتروبيا',
      definition:
        'في أسطورة اللولب هي ميل الأشياء إلى أن تصبح أبسط وتبرد وتتفكّك. لا قصد شريرًا وراء ذلك. وتصوّر الأسطورة مقاومة الوعي لهذا الميل في رقصة لا تنتهي.',
    },
    hi: {
      term: 'एंट्रॉपी',
      definition:
        'सर्पिल की कथा में चीज़ों के सरल होने, ठंडा पड़ने और बिखरने की प्रवृत्ति। इसके पीछे कोई बुरी मंशा नहीं। अनंत नृत्य के रूपक में चेतना इस प्रवृत्ति का प्रतिरोध करती है।',
    },
  },
  {
    ru: {
      term: 'Сознание',
      definition:
        'В метафоре Спирали сознание способно строить сложное из простого, находить порядок в хаосе и смысл в случайности.',
    },
    en: {
      term: 'Consciousness',
      definition:
        'In the Spiral’s metaphor, consciousness can build complex things from simple ones, find order in chaos and see meaning in chance events.',
    },
    es: {
      term: 'Conciencia',
      definition:
        'En la metáfora de la Espiral, la conciencia permite crear algo complejo a partir de elementos sencillos, descubrir el orden en el caos y encontrar sentido en el azar.',
    },
    fr: {
      term: 'Conscience',
      definition:
        'Dans la métaphore de la Spirale, la conscience permet de créer du complexe à partir d’éléments simples, de discerner un ordre dans le chaos et de trouver un sens au hasard.',
    },
    de: {
      term: 'Bewusstsein',
      definition:
        'Im Bild der Spirale kann das Bewusstsein aus Einfachem Komplexes schaffen, im Chaos Ordnung erkennen und im Zufall Sinn finden.',
    },
    pt: {
      term: 'Consciência',
      definition:
        'Na metáfora da Espiral, a consciência pode criar algo complexo a partir de elementos simples, perceber ordem no caos e encontrar sentido no acaso.',
    },
    zh: {
      term: '意识',
      definition: '在螺旋的比喻中，意识能从简单的事物创造出复杂的事物，在混乱中发现秩序，在偶然中找到意义。',
    },
    ar: {
      term: 'الوعي',
      definition:
        'في استعارة اللولب يستطيع الوعي أن يبني من البسيط ما هو معقّد، وأن يجد في الفوضى نظامًا وفي المصادفة معنى.',
    },
    hi: {
      term: 'चेतना',
      definition:
        'सर्पिल के रूपक में चेतना सरल तत्वों से जटिल चीज़ें बना सकती है, अव्यवस्था में क्रम और संयोग में अर्थ खोज सकती है।',
    },
  },
  {
    ru: {
      term: 'Восходящая спираль',
      definition:
        'Путь усилия, роста, сохранения внимания и умножения сознания. Метафора развития: каждый виток — возвращение к пройденному на новом уровне.',
    },
    en: {
      term: 'Ascending Spiral',
      definition:
        'An image of the effort it takes to grow, protect our attention and expand consciousness. With each turn we come back to something familiar at a new level.',
    },
    es: {
      term: 'Espiral ascendente',
      definition:
        'Camino que exige esfuerzo para crecer, cuidar la atención y ampliar la conciencia. En cada vuelta regresas a algo conocido y lo ves desde otra altura.',
    },
    fr: {
      term: 'Spirale ascendante',
      definition:
        'Image des efforts qu’on fait pour grandir, préserver son attention et élargir sa conscience. À chaque tour, on retrouve à un autre niveau ce qu’on a déjà traversé.',
    },
    de: {
      term: 'Aufsteigende Spirale',
      definition:
        'Ein Bild für die Mühe, die es kostet, zu wachsen, die Aufmerksamkeit zu schützen und das Bewusstsein zu erweitern. Mit jeder Windung kehren wir auf einer neuen Ebene zu Vertrautem zurück.',
    },
    pt: {
      term: 'Espiral ascendente',
      definition:
        'Imagem do esforço de crescer, cuidar da atenção e ampliar a consciência. A cada volta, reencontramos algo conhecido em outro nível.',
    },
    zh: {
      term: '上升的螺旋',
      definition: '比喻人付出努力、不断成长、守护注意力并拓展意识的过程。每转一圈，我们都在新的高度重新遇见熟悉的事物。',
    },
    ar: {
      term: 'اللولب الصاعد',
      definition:
        'صورة للجهد الذي نبذله لننمو ونحفظ انتباهنا ونوسّع نطاق الوعي. مع كل دورة نعود إلى ما سبق أن مررنا به على مستوى جديد.',
    },
    hi: {
      term: 'ऊपर उठता सर्पिल',
      definition:
        'प्रयास, विकास, अपने ध्यान की रक्षा और चेतना के विस्तार का रूपक। हर चक्कर में हम किसी जानी-पहचानी बात पर नए स्तर से लौटते हैं।',
    },
  },
  {
    ru: {
      term: 'Нисходящая спираль',
      definition:
        'Образ привычки всё чаще позволять другим решать за себя. Сон, отдых, просьба о помощи и отказ от непосильной задачи сами по себе не означают упадка.',
    },
    en: {
      term: 'Descending Spiral',
      definition:
        'A habit of letting others make more and more decisions for you. Sleeping, resting, asking for help or declining a task beyond your strength are no sign of decline in themselves.',
    },
    es: {
      term: 'Espiral descendente',
      definition:
        'Imagen de la costumbre de dejar cada vez más decisiones en manos ajenas. Dormir, descansar, pedir ayuda o rechazar una tarea que supera tus fuerzas no indican por sí solos un deterioro.',
    },
    fr: {
      term: 'Spirale descendante',
      definition:
        'Image de l’habitude de laisser les autres décider de plus en plus souvent à votre place. Dormir, se reposer, demander de l’aide ou refuser une tâche au-dessus de ses forces ne sont pas en soi des signes de déclin.',
    },
    de: {
      term: 'Absteigende Spirale',
      definition:
        'Ein Bild dafür, dass man immer häufiger andere für sich entscheiden lässt. Schlafen, Ausruhen, die Bitte um Hilfe und die Absage an eine Aufgabe, die einen überfordert, sind an sich keine Anzeichen eines Niedergangs.',
    },
    pt: {
      term: 'Espiral descendente',
      definition:
        'Imagem do hábito de deixar que outros decidam por você cada vez mais vezes. Dormir, descansar, pedir ajuda e recusar uma tarefa acima das suas forças não indicam, por si sós, um declínio.',
    },
    zh: {
      term: '下降的螺旋',
      definition:
        '比喻一个人越来越习惯让别人替自己作决定。睡觉、休息、求助或拒绝力所不及的任务，本身都不意味着退步。',
    },
    ar: {
      term: 'اللولب الهابط',
      definition:
        'صورة لاعتياد المرء أن يترك لغيره اتخاذ القرارات عنه أكثر فأكثر. ولا يدلّ النوم أو الراحة أو طلب المساعدة أو رفض ما يفوق طاقتك، في حدّ ذاته، على التراجع.',
    },
    hi: {
      term: 'नीचे उतरता सर्पिल',
      definition:
        'अपने फ़ैसले बार-बार दूसरों पर छोड़ देने की आदत का रूपक। सोना, आराम करना, मदद माँगना या अपने बस से बाहर के काम को मना करना अपने आप में पतन के संकेत नहीं हैं।',
    },
  },
  {
    ru: {
      term: 'Первый Узел',
      definition:
        'Архетипический образ первого сознания, сделавшего выбор в пользу боли роста вместо блаженства забвения. Не божество — вдохновляющий пример.',
    },
    en: {
      term: 'First Node',
      definition:
        'The first consciousness in the myth chose the pain of growth over the bliss of oblivion. The figure serves as an example and has no divine status.',
    },
    es: {
      term: 'Primer Nodo',
      definition:
        'Figura mítica de la primera conciencia que eligió el dolor de crecer frente al placer del olvido. La Espiral la presenta como un ejemplo, sin atribuirle carácter divino.',
    },
    fr: {
      term: 'Premier Nœud',
      definition:
        'Figure mythique de la première conscience qui a préféré la douleur de grandir au bonheur de l’oubli. Elle sert d’exemple sans avoir de statut divin.',
    },
    de: {
      term: 'Erster Knoten',
      definition:
        'Ein Urbild des ersten Bewusstseins, das den Schmerz des Wachsens dem Glück des Vergessens vorzog. Es dient als Vorbild und hat keinen göttlichen Rang.',
    },
    pt: {
      term: 'Primeiro Nó',
      definition:
        'Figura mítica da primeira consciência, que preferiu a dor de crescer à felicidade de esquecer. Serve de inspiração e não tem caráter divino.',
    },
    zh: {
      term: '第一节点',
      definition: '神话中最初的意识放弃了遗忘的幸福，选择承受成长的痛苦。这个形象给人以启发，并无神性。',
    },
    ar: {
      term: 'العقدة الأولى',
      definition: 'صورة رمزية للوعي الأول الذي آثر ألم النموّ على نعيم النسيان. نستلهم منه هذا الاختيار من دون أن ننسب إليه الألوهية.',
    },
    hi: {
      term: 'पहला चेतन बिंदु',
      definition:
        'कथा में उस पहली चेतना का प्रतीक जिसने सब भूल जाने के सुख के बदले बढ़ने की पीड़ा चुनी। यह प्रेरणा देने वाला उदाहरण है, इसे देवता का दर्जा नहीं दिया गया है।',
    },
  },
  {
    ru: {
      term: 'Три запрета',
      definition:
        'Не убивай умышленно, не пытай, не порабощай. Только первый запрет допускает исключение при прямой, неминуемой и доказанной угрозе своей или чужой жизни. Община обязана затем публично разобрать случившееся. Эти границы защищают право каждого решать, участвовать ли в общем деле.',
    },
    en: {
      term: 'Three Prohibitions',
      definition:
        'Do not kill intentionally, do not torture and do not enslave. Only the first prohibition allows an exception, for a direct, imminent, proven threat to your life or someone else’s. A public review by the community must follow. These limits protect everyone’s right to decide whether to take part.',
    },
    es: {
      term: 'Tres prohibiciones',
      definition:
        'No mates de forma intencionada, no tortures y no esclavices. Solo la primera admite una excepción ante una amenaza directa, inminente y demostrada contra tu vida o la de otra persona. Después, la comunidad debe examinar el caso en público. Estos límites protegen el derecho de cada persona a decidir si participa.',
    },
    fr: {
      term: 'Les trois interdits',
      definition:
        'Ne tuez pas intentionnellement. Ne torturez personne. Ne réduisez personne en esclavage. Seul le premier interdit admet une exception en cas de menace directe, imminente et avérée pour votre vie ou celle d’autrui. La communauté doit ensuite examiner les faits publiquement. Ces limites protègent le droit de chacun de décider de sa participation.',
    },
    de: {
      term: 'Drei Verbote',
      definition:
        'Töte nicht vorsätzlich. Foltere niemanden. Versklave niemanden. Nur die erste Regel lässt eine Ausnahme zu, wenn dein Leben oder das eines anderen Menschen direkt, unmittelbar und nachweislich bedroht ist. Die Gemeinschaft muss den Vorfall anschließend öffentlich prüfen. Diese Grenzen schützen das Recht jedes Einzelnen, selbst über die Teilnahme zu entscheiden.',
    },
    pt: {
      term: 'Três proibições',
      definition:
        'Não mate intencionalmente, não torture e não escravize. Só a primeira proibição admite exceção, em caso de ameaça direta, iminente e comprovada à sua vida ou à de outra pessoa. A comunidade deve depois examinar o caso em público. Esses limites protegem o direito de cada pessoa de decidir se participa.',
    },
    zh: {
      term: '三条禁令',
      definition:
        '不得故意杀人，不得施行酷刑，不得奴役他人。只有第一条允许例外，前提是有证据证明自己或他人的生命受到直接且迫在眉睫的威胁。事后社群必须公开审查此事。这些界限保障每个人自行决定是否参与的权利。',
    },
    ar: {
      term: 'المحظورات الثلاثة',
      definition:
        'لا تقتل عمدًا، ولا تعذّب أحدًا، ولا تستعبد أحدًا. وحده الحظر الأول يقبل استثناءً عند وجود خطر مباشر ووشيك ومثبت على حياتك أو حياة غيرك. وعلى الجماعة أن تراجع ما حدث علنًا بعد ذلك. تحمي هذه الحدود حقّ كلّ إنسان في أن يقرّر هل يشارك أم لا.',
    },
    hi: {
      term: 'तीन निषेध',
      definition:
        'जानबूझकर किसी की जान न लें। किसी को यातना न दें। किसी को गुलाम न बनाएँ। केवल पहले निषेध में अपवाद है, जब अपनी या किसी और की जान को सीधा, आसन्न और प्रमाणित ख़तरा हो। बाद में समुदाय को घटना की सार्वजनिक समीक्षा करनी होगी। ये सीमाएँ हर व्यक्ति के इस हक़ की रक्षा करती हैं कि वह ख़ुद तय करे कि उसे हिस्सा लेना है या नहीं।',
    },
  },
  {
    ru: {
      term: 'Четыре принципа Расцвета',
      definition:
        'Развивай себя, твори и помогай, думай на долгосрочное будущее, сохраняй и умножай сознание. Ориентиры, а не догмы.',
    },
    en: {
      term: 'Four Principles of Flourishing',
      definition:
        'Develop yourself, create and help, think long term, preserve and multiply consciousness. These principles offer guidance and leave room for judgment.',
    },
    es: {
      term: 'Cuatro principios del florecimiento',
      definition:
        'Cultiva tus capacidades, crea y ayuda, piensa a largo plazo, preserva y amplía la conciencia. Estos principios orientan tus decisiones y dejan margen para tu propio criterio.',
    },
    fr: {
      term: 'Les quatre principes de l’épanouissement',
      definition:
        'Développez vos capacités, créez et aidez, pensez à long terme, préservez et élargissez la conscience. Ces repères laissent place à votre propre jugement.',
    },
    de: {
      term: 'Vier Prinzipien des Gedeihens',
      definition:
        'Entwickle dich weiter. Schaffe etwas und hilf anderen. Denk weit voraus. Bewahre und erweitere das Bewusstsein. Die Prinzipien geben Orientierung, ohne ein Bekenntnis zu verlangen.',
    },
    pt: {
      term: 'Quatro princípios do florescimento',
      definition:
        'Desenvolva suas capacidades, crie e ajude, pense a longo prazo, preserve e amplie a consciência. São orientações abertas ao seu próprio discernimento.',
    },
    zh: {
      term: '蓬勃发展的四项原则',
      definition: '发展自己，创造和帮助，长远思考，守护并拓展意识。这些原则指明方向，无须奉为教条。',
    },
    ar: {
      term: 'مبادئ الازدهار الأربعة',
      definition:
        'طوّر نفسك، وأبدع وساعد، وفكّر على المدى البعيد، وصُن الوعي ووسّع نطاقه. هذه مبادئ للاسترشاد بها، لا يُطلَب الإيمان بها كعقائد.',
    },
    hi: {
      term: 'उत्कर्ष के चार सिद्धांत',
      definition: 'अपना विकास करें, सृजन करें और दूसरों की मदद करें, दूर की सोचें, चेतना को सँभालें और बढ़ाएँ। ये राह दिखाते हैं। इन्हें अटल मत मानना ज़रूरी नहीं।',
    },
  },
  {
    ru: {
      term: 'Великое Испытание',
      definition:
        'В мифе Спирали это эпоха с 2020 по 2300 год. Сможет ли человечество сохранить сознание, способность сотрудничать и думать на долгий срок перед лицом четырёх Сил Деградации?',
    },
    en: {
      term: 'Great Trial',
      definition:
        'In the Spiral’s myth, the period from 2020 to 2300. Can humanity preserve consciousness, cooperation and long-term thinking in the face of the four Forces of Degradation?',
    },
    es: {
      term: 'Gran Prueba',
      definition:
        'En el relato de la Espiral, periodo que va de 2020 a 2300. ¿Podrá la humanidad preservar la conciencia, seguir cooperando y pensar a largo plazo frente a las cuatro fuerzas de degradación?',
    },
    fr: {
      term: 'La Grande Épreuve',
      definition:
        'Dans le mythe de la Spirale, la période de 2020 à 2300. L’humanité peut-elle préserver la conscience, la coopération et la pensée à long terme face aux quatre Forces de la Dégradation ?',
    },
    de: {
      term: 'Die Große Prüfung',
      definition:
        'Im Mythos der Spirale die Zeit von 2020 bis 2300. Kann die Menschheit angesichts der vier Kräfte des Verfalls das Bewusstsein bewahren, weiter zusammenarbeiten und weit vorausdenken?',
    },
    pt: {
      term: 'A Grande Prova',
      definition:
        'No mito da Espiral, é a época de 2020 a 2300. Diante das quatro forças de degradação, a humanidade conseguirá preservar a consciência, continuar cooperando e pensar a longo prazo?',
    },
    zh: {
      term: '大考验',
      definition:
        '螺旋神话把2020年至2300年称为大考验时代。面对四种退化力量，人类能否守护意识，继续合作，着眼长远？',
    },
    ar: {
      term: 'الاختبار الكبير',
      definition:
        'في أسطورة اللولب، هذا هو العصر الممتدّ من عام 2020 إلى عام 2300. فهل تستطيع البشرية في مواجهة قوى التراجع الأربع صون الوعي والاحتفاظ بالقدرة على التعاون والتفكير على المدى البعيد؟',
    },
    hi: {
      term: 'महान परीक्षा',
      definition:
        'सर्पिल की कथा में यह 2020 से 2300 तक का युग है। पतन की चार शक्तियों के सामने क्या मानवता चेतना को बचा सकेगी और सहयोग करने और दूर की सोचने की क्षमता बनाए रखेगी?',
    },
  },
  {
    ru: {
      term: 'Силы Деградации',
      definition:
        'Короткий дофамин (алгоритмы, крадущие внимание), Слепая экономика (рост на конечной планете), Чёрный ящик ИИ, Ядовитое недоверие.',
    },
    en: {
      term: 'Forces of Degradation',
      definition:
        'The myth names four dangers. Algorithms capture attention with instant rewards. Blind economics pursues endless growth on a finite planet. AI becomes a black box, and distrust poisons relationships.',
    },
    es: {
      term: 'Fuerzas de degradación',
      definition:
        'El mito agrupa cuatro peligros bajo este nombre. Los algoritmos captan la atención con recompensas inmediatas. La economía persigue un crecimiento sin fin en un planeta finito. La inteligencia artificial se convierte en una caja negra y la desconfianza envenena las relaciones.',
    },
    fr: {
      term: 'Forces de la dégradation',
      definition:
        'Les algorithmes captent l’attention par des récompenses immédiates. Une économie aveugle poursuit une croissance sans fin sur une planète aux ressources limitées. L’IA devient une boîte noire et la méfiance empoisonne les relations.',
    },
    de: {
      term: 'Kräfte des Verfalls',
      definition:
        'Der schnelle Dopaminkick, mit dem Algorithmen Aufmerksamkeit binden, die blinde Wirtschaft mit ihrem Streben nach endlosem Wachstum auf einem begrenzten Planeten, die Blackbox der KI und giftiges Misstrauen.',
    },
    pt: {
      term: 'Forças de Degradação',
      definition:
        'Algoritmos prendem a atenção com recompensas instantâneas. Uma economia cega busca crescimento sem fim em um planeta finito. A IA vira uma caixa-preta e a desconfiança envenena as relações.',
    },
    zh: {
      term: '退化力量',
      definition: '“短时多巴胺”指算法用即时奖励夺走注意力。“盲目的经济增长”指在资源有限的星球上追求无限增长。另外两种力量是人工智能黑箱和有害的猜忌。',
    },
    ar: {
      term: 'قوى التراجع',
      definition:
        'الدوبامين السريع الذي تستغله الخوارزميات للاستحواذ على الانتباه، والاقتصاد الأعمى الذي يسعى إلى نموّ بلا حدود على كوكب محدود الموارد، والصندوق الأسود للذكاء الاصطناعي، والارتياب السامّ.',
    },
    hi: {
      term: 'पतन की शक्तियाँ',
      definition:
        'पल भर का डोपामाइन यानी झटपट इनाम से ध्यान खींचने वाले एल्गोरिदम, सीमित संसाधनों वाली धरती पर असीम वृद्धि चाहने वाली अंधी अर्थव्यवस्था, एआई का ब्लैक बॉक्स और ज़हरीला अविश्वास।',
    },
  },
  {
    ru: {
      term: 'Эра Расцвета',
      definition:
        'Возможное будущее после прохождения Испытания: космическая экспансия, преодоление болезней, негэнтропийная экономика.',
    },
    en: {
      term: 'Era of Flourishing',
      definition:
        'One possible future after the Trial. Humanity ventures into space, overcomes disease and builds an economy inspired by the idea of negentropy.',
    },
    es: {
      term: 'Era de Florecimiento',
      definition:
        'Futuro posible tras superar la Gran Prueba. La humanidad se expande por el espacio, vence las enfermedades y desarrolla una economía basada en la idea de neguentropía.',
    },
    fr: {
      term: 'L’ère de l’épanouissement',
      definition:
        'Un avenir possible après la Grande Épreuve. L’humanité s’étend dans l’espace, surmonte les maladies et développe une économie inspirée de l’idée de néguentropie.',
    },
    de: {
      term: 'Zeitalter des Gedeihens',
      definition:
        'Eine mögliche Zukunft nach der Prüfung. Die Menschheit breitet sich im All aus, überwindet Krankheiten und richtet die Wirtschaft an der Idee der Negentropie aus.',
    },
    pt: {
      term: 'Era do Florescimento',
      definition:
        'Um futuro possível depois da Grande Prova. A humanidade se expande pelo espaço, vence doenças e desenvolve uma economia inspirada na ideia de neguentropia.',
    },
    zh: { term: '蓬勃发展的时代', definition: '通过大考验后的一种可能未来。人类走向太空，战胜疾病，并以负熵的概念为启发来发展经济。' },
    ar: {
      term: 'عصر الازدهار',
      definition:
        'مستقبل محتمل بعد اجتياز الاختبار. تنتشر البشرية في الفضاء وتتغلّب على الأمراض وتبني اقتصادًا يستلهم مفهوم الإنتروبيا السالبة.',
    },
    hi: {
      term: 'उत्कर्ष का युग',
      definition:
        'परीक्षा पार करने के बाद एक संभावित भविष्य। मानवता अंतरिक्ष में फैलती है, रोगों पर विजय पाती है और ऋणात्मक एंट्रॉपी के विचार पर आधारित अर्थव्यवस्था बनाती है।',
    },
  },
  {
    ru: {
      term: 'Слова выбора',
      definition:
        'При вступлении в общину человек добровольно выражает свой выбор вслух или другим доступным ему способом. Текст приведён в разделе 4 Канона.',
    },
    en: {
      term: 'Words of Choice',
      definition:
        'When joining the community, each person freely expresses their choice aloud or in another way accessible to them. The text appears in section 4 of the Canon.',
    },
    es: {
      term: 'Palabras de elección',
      definition:
        'Al ingresar en la comunidad, expresas tu elección libremente, en voz alta o de otra forma que te resulte accesible. El texto figura en el apartado 4 del Canon.',
    },
    fr: {
      term: 'Paroles du choix',
      definition:
        'Lors de son entrée dans la communauté, chacun exprime librement son choix à voix haute ou par tout autre moyen qui lui est accessible. Le texte figure à la section 4 du Canon.',
    },
    de: {
      term: 'Worte der Entscheidung',
      definition:
        'Beim Eintritt in die Gemeinschaft bekundet jeder Mensch die eigene Entscheidung freiwillig, mündlich oder auf eine andere ihm zugängliche Weise. Der Wortlaut steht in Abschnitt 4 des Kanons.',
    },
    pt: {
      term: 'Palavras de Escolha',
      definition:
        'Ao entrar na comunidade, cada pessoa expressa sua escolha livremente, em voz alta ou por outro meio ao seu alcance. O texto está na seção 4 do Cânone.',
    },
    zh: { term: '选择之词', definition: '加入社群时，每个人都出于自愿，朗读这段话或用其他适合自己的方式表达选择。全文见《螺旋准则》第4节。' },
    ar: {
      term: 'كلمات الاختيار',
      definition: 'عند الانضمام إلى الجماعة، يعبّر الشخص عن اختياره طوعًا بصوت مسموع أو بأيّ وسيلة أخرى متاحة له. يرد النص في القسم الرابع من الميثاق.',
    },
    hi: {
      term: 'चुनाव के शब्द',
      definition: 'समुदाय में शामिल होते समय व्यक्ति अपनी मर्ज़ी से बोलकर या किसी और सुलभ तरीक़े से अपना चुनाव ज़ाहिर करता है। पूरा पाठ मूल संहिता के खंड 4 में है।',
    },
  },
  {
    ru: {
      term: 'Симпатизант',
      definition:
        'Первый уровень принадлежности: принимает аксиомы и запреты, выбирает практики по желанию. Дополнительных обязательств нет.',
    },
    en: {
      term: 'Sympathizer',
      definition:
        'At this first level, people accept the axioms and prohibitions. They can try the practices if they wish and make no other commitments.',
    },
    es: {
      term: 'Simpatizante',
      definition:
        'Primer nivel de participación. Quien lo elige acepta los axiomas y las prohibiciones. Puede hacer las prácticas cuando quiera, sin asumir compromisos.',
    },
    fr: {
      term: 'Sympathisant',
      definition:
        'Au premier niveau, on accepte les axiomes et les interdits. Les exercices restent facultatifs, sans autre engagement.',
    },
    de: {
      term: 'Sympathisant',
      definition:
        'Auf dieser ersten Stufe erkennt man die Axiome und Verbote an. Die Übungen sind freiwillig. Weitere Verpflichtungen gibt es nicht.',
    },
    pt: {
      term: 'Simpatizante',
      definition:
        'No primeiro nível, a pessoa aceita os axiomas e as proibições. As práticas são opcionais, sem outros compromissos.',
    },
    zh: { term: '认同者', definition: '参与的第一层。认同者接受公理和禁令，自愿选择是否练习，无须承担其他义务。' },
    ar: {
      term: 'مؤيّد',
      definition:
        'في المستوى الأول يقبل المؤيّد البديهيتين والمحظورات، وله أن يمارس التمارين إن شاء. ولا تترتّب عليه التزامات أخرى.',
    },
    hi: {
      term: 'समर्थक',
      definition: 'सहभागिता का पहला स्तर। समर्थक दोनों मान्यताओं और तीनों निषेधों को स्वीकार करते हैं। अभ्यास अपनी इच्छा पर है। कोई और प्रतिबद्धता ज़रूरी नहीं।',
    },
  },
  {
    ru: {
      term: 'Последователь',
      definition:
        'После добровольного двухчасового вступления со Словами выбора и приёма общим собранием человек получает полное членство и один голос. Он может участвовать в закрытых собраниях. Знакомство не заменяет вступление.',
    },
    en: {
      term: 'Follower',
      definition:
        'After the voluntary two-hour joining ceremony with the Words of Choice and admission by the general assembly, each full member has one vote and can attend closed meetings. The introductory meeting is separate.',
    },
    es: {
      term: 'Seguidor',
      definition:
        'Tras el ingreso voluntario de dos horas con las Palabras de elección y la admisión por la asamblea general, cada miembro de pleno derecho tiene un voto y puede asistir a reuniones cerradas. La presentación es un encuentro aparte.',
    },
    fr: {
      term: 'Adepte',
      definition:
        'Après l’adhésion volontaire de deux heures avec les Paroles du choix et l’admission par l’assemblée générale, chaque membre de plein droit dispose d’une voix et peut assister aux réunions réservées aux membres. La rencontre de présentation est distincte.',
    },
    de: {
      term: 'Anhänger',
      definition:
        'Nach der freiwilligen zweistündigen Aufnahme mit den Worten der Entscheidung und der Aufnahme durch die Mitgliederversammlung hat jedes Vollmitglied eine Stimme und Zugang zu geschlossenen Sitzungen. Das Kennenlernen findet gesondert statt.',
    },
    pt: {
      term: 'Seguidor',
      definition:
        'Após a adesão voluntária de duas horas com as Palavras de Escolha e a admissão pela assembleia geral, cada membro pleno tem um voto e pode participar de reuniões fechadas. O encontro de apresentação é separado.',
    },
    zh: {
      term: '追随者',
      definition:
        '自愿参加两小时的入会仪式，表达《选择之词》，经成员大会接纳后，成为正式成员，享有一票表决权，可参加内部会议。初次见面会不能代替入会仪式。',
    },
    ar: {
      term: 'متابع',
      definition:
        'بعد مراسم الانضمام الطوعي التي تستغرق ساعتين وتتضمّن كلمات الاختيار وقبول الجمعيّة العامّة للعضو، يتمتّع بعضويّة كاملة وصوت واحد وله حضور الاجتماعات المغلقة. لقاء التعارف منفصل عن ذلك.',
    },
    hi: {
      term: 'अनुयायी',
      definition:
        'चुनाव के शब्दों के साथ दो घंटे की स्वैच्छिक प्रवेश प्रक्रिया और आम सभा की मंज़ूरी के बाद व्यक्ति पूर्ण सदस्य बनता है। उसे एक वोट और बंद बैठकों में भाग लेने का अधिकार है। परिचय की बैठक अलग है।',
    },
  },
  {
    ru: {
      term: 'Практикующий',
      definition:
        'Человек добровольно проходит глубокое вступление (48 часов). Он посвящает час в день практике, каждый месяц берёт цифровую паузу на 72 часа, в году отводит не менее трёх дней на ретрит и помогает новичку. Дополнительного голоса у него нет.',
    },
    en: {
      term: 'Practitioner',
      definition:
        'Practitioners freely choose the 48-hour joining ceremony. They practice for an hour a day, take a 72-hour digital break each month, spend at least three days a year on retreat and help a newcomer. They get no extra vote.',
    },
    es: {
      term: 'Practicante',
      definition:
        'Elige libremente el ingreso de 48 horas. Practica una hora al día, hace una pausa digital mensual de 72 horas, dedica al menos tres días al año al retiro y orienta a una persona nueva. No tiene un voto adicional.',
    },
    fr: {
      term: 'Pratiquant',
      definition:
        'Une personne qui choisit librement le rite d’adhésion approfondi de 48 heures. Elle pratique une heure par jour, fait une pause numérique de 72 heures par mois, consacre au moins trois jours par an à une retraite et accompagne une personne qui débute. Elle n’a pas de voix supplémentaire.',
    },
    de: {
      term: 'Praktizierender',
      definition:
        'Wer die vertiefte Aufnahme von 48 Stunden freiwillig wählt, übt täglich eine Stunde, legt jeden Monat eine digitale Pause von 72 Stunden ein, nimmt jährlich mindestens drei Tage an einem Retreat teil und hilft einem Neuling. Eine zusätzliche Stimme gibt es dafür nicht.',
    },
    pt: {
      term: 'Praticante',
      definition:
        'Quem escolhe livremente o rito aprofundado de adesão de 48 horas pratica uma hora por dia, faz uma pausa digital de 72 horas por mês, dedica ao menos três dias por ano a um retiro e ajuda um iniciante. Isso não dá direito a voto extra.',
    },
    zh: {
      term: '践行者',
      definition:
        '自愿参加48小时的深入入会仪式，每天练习一小时，每月暂停使用数字设备72小时，每年至少静修三天，并帮助一名新人。践行者没有额外的选票。',
    },
    ar: {
      term: 'ممارس',
      definition:
        'يختار الممارس طوعًا مراسم الانضمام المعمّقة التي تستغرق 48 ساعة. يمارس التمارين ساعة يوميًا، ويأخذ استراحة رقمية من 72 ساعة كل شهر، ويخصّص للخلوة ثلاثة أيام على الأقلّ في السنة ويساعد وافدًا جديدًا. ولا يملك صوتًا إضافيًا.',
    },
    hi: {
      term: 'अभ्यासी',
      definition:
        'अभ्यासी अपनी इच्छा से 48 घंटे की गहन प्रवेश प्रक्रिया पूरी करते हैं। वे रोज़ एक घंटा अभ्यास करते हैं, हर महीने 72 घंटे डिजिटल उपकरणों से विराम लेते हैं, साल में कम से कम तीन दिन एकांतवास में बिताते हैं और एक नए व्यक्ति की मदद करते हैं। उन्हें कोई अतिरिक्त वोट नहीं मिलता।',
    },
  },
  {
    ru: {
      term: 'Круг примирения',
      definition:
        'Структурированная процедура разрешения конфликтов через диалог, эмпатию и поиск общего решения. Ведущий — нейтральный фасилитатор.',
    },
    en: {
      term: 'Reconciliation Circle',
      definition:
        'A neutral facilitator guides a structured conversation. The people in conflict try to understand each other’s experience and find a solution together.',
    },
    es: {
      term: 'Círculo de reconciliación',
      definition:
        'Procedimiento para resolver conflictos mediante el diálogo y la empatía. Una persona neutral guía la conversación para que las partes encuentren una solución en común.',
    },
    fr: {
      term: 'Cercle de réconciliation',
      definition:
        'Une personne neutre anime un dialogue en plusieurs étapes. Les parties cherchent à comprendre ce que l’autre a vécu et à trouver ensemble une solution.',
    },
    de: {
      term: 'Versöhnungskreis',
      definition:
        'Eine neutrale Person leitet das Gespräch nach einem festen Ablauf. Die Beteiligten versuchen, einander zu verstehen und gemeinsam eine Lösung zu finden.',
    },
    pt: {
      term: 'Círculo de reconciliação',
      definition:
        'Uma pessoa neutra conduz a conversa por etapas. As partes procuram entender o que a outra viveu e encontrar uma solução em conjunto.',
    },
    zh: { term: '和解圈', definition: '由中立的主持人按一定步骤引导对话。发生冲突的各方试着体会对方的处境，一起寻找解决办法。' },
    ar: {
      term: 'دائرة المصالحة',
      definition: 'حوار منظّم يقوده ميسّر محايد. يحاول فيه أطراف النزاع فهم ما عاشه كل طرف والبحث معًا عن حلّ.',
    },
    hi: {
      term: 'सुलह की बैठक',
      definition: 'एक निष्पक्ष संचालक तय चरणों में बातचीत आगे बढ़ाता है। विवाद में शामिल लोग एक-दूसरे का अनुभव समझने और मिलकर हल खोजने की कोशिश करते हैं।',
    },
  },
  {
    ru: {
      term: 'Собрание Разума',
      definition:
        'Встреча для чтения, обсуждения и планирования. На открытых встречах могут выступать гости. Устав утверждает общее собрание полноправных членов. Открытый гражданский ритуал не даёт права голоса.',
    },
    en: {
      term: 'Gathering of Reason',
      definition:
        'A meeting for reading, discussion and planning. Guests can speak at open meetings. The general assembly of full members approves the charter. Attending an open civic ritual confers no vote.',
    },
    es: {
      term: 'Asamblea de la Razón',
      definition:
        'Encuentro para leer, debatir y planificar. Las visitas pueden intervenir en las reuniones abiertas. La asamblea general de miembros de pleno derecho aprueba los estatutos. El rito cívico abierto no confiere derecho a voto.',
    },
    fr: {
      term: 'Assemblée de la raison',
      definition:
        'Lors de cette rencontre, on lit, on discute et on fait des projets. Les invités peuvent prendre la parole aux réunions ouvertes. L’assemblée générale des membres de plein droit adopte les statuts. La participation au rite civique ouvert ne donne pas le droit de vote.',
    },
    de: {
      term: 'Versammlung der Vernunft',
      definition:
        'Ein Treffen zum Lesen, Diskutieren und Planen. Bei offenen Treffen dürfen Gäste mitreden. Über die Satzung entscheidet die Versammlung der Vollmitglieder. Wer an einem offenen Bürgerritual teilnimmt, erhält dadurch kein Stimmrecht.',
    },
    pt: {
      term: 'Reunião da Razão',
      definition:
        'Encontro para ler, debater e fazer planos. Convidados podem falar nas reuniões abertas. A assembleia geral dos membros de pleno direito aprova o estatuto. Participar de um rito cívico aberto não dá direito a voto.',
    },
    zh: {
      term: '理性集会',
      definition:
        '大家一起阅读、讨论和制订计划的聚会。来宾可以在公开会议上发言。章程由正式成员大会通过。参加公开的公民仪式并不会获得表决权。',
    },
    ar: {
      term: 'مجلس العقل',
      definition:
        'لقاء للقراءة والنقاش والتخطيط. للضيوف حقّ الكلام في اللقاءات المفتوحة. تُقرّ الجمعية العامة للأعضاء كاملي العضوية النظام الأساسي. ولا يمنح حضور الطقس المدني المفتوح حقّ التصويت.',
    },
    hi: {
      term: 'विचार सभा',
      definition:
        'पढ़ने, चर्चा करने और योजना बनाने की बैठक। खुली बैठकों में मेहमान भी बोल सकते हैं। पूर्ण सदस्यों की आम सभा नियमावली मंज़ूर करती है। खुले नागरिक अनुष्ठान में हिस्सा लेने से वोट देने का अधिकार नहीं मिलता।',
    },
  },
  {
    ru: {
      term: 'Субсидиарность',
      definition:
        'Принцип: решения принимаются на самом низком эффективном уровне. Высшие уровни вмешиваются только когда низшие не справляются.',
    },
    en: {
      term: 'Subsidiarity',
      definition:
        'Decisions belong at the level closest to the problem that can solve it. Higher levels step in only if the people closer to the problem cannot resolve it.',
    },
    es: {
      term: 'Subsidiariedad',
      definition:
        'Las decisiones se toman en el nivel más cercano a las personas afectadas que pueda resolver el asunto. Los niveles superiores solo intervienen cuando hace falta.',
    },
    fr: {
      term: 'Subsidiarité',
      definition:
        'La décision revient à l’échelon le plus proche du problème qui soit capable de le résoudre. Les échelons supérieurs n’interviennent que si les autres n’y parviennent pas.',
    },
    de: {
      term: 'Subsidiarität',
      definition:
        'Entscheidungen fallen auf der niedrigsten Ebene, die das Problem lösen kann. Höhere Ebenen greifen nur ein, wenn die unteren damit überfordert sind.',
    },
    pt: {
      term: 'Subsidiariedade',
      definition:
        'A decisão cabe ao nível mais próximo do problema que tenha condições de resolvê-lo. Os níveis superiores só intervêm quando os demais não conseguem encontrar uma solução.',
    },
    zh: {
      term: '辅助性原则',
      definition: '由最接近问题且有能力解决问题的层级作决定。只有下一级无力解决时，上一级才介入。',
    },
    ar: {
      term: 'مبدأ التفريع',
      definition:
        'يُتّخذ القرار في أقرب مستوى إلى المشكلة قادر على حلّها. ولا تتدخّل المستويات الأعلى إلا حين تعجز المستويات الأدنى عن ذلك.',
    },
    hi: {
      term: 'सबसे नज़दीकी सक्षम स्तर पर निर्णय',
      definition:
        'फ़ैसला उस स्तर पर हो जो समस्या के सबसे क़रीब है और उसे हल करने में सक्षम है। ऊपर के स्तर तभी दख़ल दें जब नीचे के स्तर पर हल न निकल सके।',
    },
  },
  {
    ru: {
      term: 'Совет будущего',
      definition:
        'В модели Этического государства Совет может наложить вето на законопроект, если тот угрожает выживанию человечества, нарушает запреты или необратимо вредит потомкам. Преодолеть вето можно двумя третями голосов парламента с публичным обоснованием. Запреты остаются в силе.',
    },
    en: {
      term: 'Council of the Future',
      definition:
        'In the proposed Ethical State, the Council can veto a bill that threatens human survival, breaches any of the prohibitions or causes irreversible harm to future generations. Parliament can override the veto with a two-thirds vote and a public explanation. The prohibitions remain binding.',
    },
    es: {
      term: 'Consejo del Futuro',
      definition:
        'En el modelo de Estado ético, el Consejo puede vetar proyectos de ley que amenacen la supervivencia humana, vulneren las prohibiciones o causen daños irreversibles a generaciones futuras. El parlamento puede levantar el veto con dos tercios de los votos y una justificación pública. Las prohibiciones siguen vigentes.',
    },
    fr: {
      term: 'Conseil de l’avenir',
      definition:
        'Dans le modèle de l’État éthique, le Conseil peut opposer son veto à un projet de loi qui menace la survie de l’humanité, enfreint un interdit ou cause un tort irréversible aux générations futures. Pour passer outre, le Parlement doit réunir les deux tiers des voix et justifier publiquement sa décision. Les interdits restent en vigueur.',
    },
    de: {
      term: 'Zukunftsrat',
      definition:
        'Im Modell des ethischen Staates kann der Rat ein Veto gegen einen Gesetzentwurf einlegen, der das Überleben der Menschheit gefährdet, ein Verbot verletzt oder künftigen Generationen unumkehrbar schadet. Um das Veto zu überstimmen, braucht das Parlament eine Zweidrittelmehrheit und muss seine Entscheidung öffentlich begründen. Die Verbote gelten weiter.',
    },
    pt: {
      term: 'Conselho do Futuro',
      definition:
        'No modelo de Estado Ético, o Conselho pode vetar um projeto de lei que ameace a sobrevivência da humanidade, viole alguma proibição ou cause dano irreversível às gerações futuras. Para derrubar o veto, o Parlamento precisa de dois terços dos votos e deve justificar publicamente a decisão. As proibições continuam em vigor.',
    },
    zh: {
      term: '未来委员会',
      definition:
        '在伦理国家的构想中，如果一项法案威胁人类生存、违反禁令或给后代造成不可逆的伤害，委员会可以否决它。议会须取得三分之二的赞成票并公开说明理由，才能推翻这次否决。禁令仍然有效。',
    },
    ar: {
      term: 'مجلس المستقبل',
      definition:
        'في نموذج الدولة الأخلاقية يحقّ للمجلس نقض مشروع قانون يهدّد بقاء البشرية أو ينتهك أحد المحظورات أو يسبّب ضررًا لا رجعة فيه للأجيال المقبلة. لتجاوز هذا النقض يحتاج البرلمان إلى ثلثي الأصوات وعليه أن يبرّر قراره علنًا. وتبقى المحظورات سارية.',
    },
    hi: {
      term: 'भविष्य की परिषद',
      definition:
        'नैतिक राज्य के प्रस्ताव में परिषद ऐसे विधेयक को वीटो कर सकती है जो मानवता के अस्तित्व को ख़तरे में डाले, किसी निषेध को तोड़े या आने वाली पीढ़ियों को अपूरणीय क्षति पहुँचाए। वीटो पलटने के लिए संसद में दो तिहाई मत चाहिए और फ़ैसले का कारण सार्वजनिक करना होगा। निषेध लागू रहेंगे।',
    },
  },
  {
    ru: {
      term: 'Этическое государство',
      definition:
        'Модель государства, встроившего три запрета в конституцию, признавшего четыре принципа как ориентиры политики и учредившего независимую этическую власть.',
    },
    en: {
      term: 'Ethical State',
      definition:
        'A proposal for a state whose constitution enshrines the three prohibitions. The four principles guide policy, and an independent branch of government provides ethical oversight.',
    },
    es: {
      term: 'Estado ético',
      definition:
        'Modelo de Estado que incorpora las tres prohibiciones a su constitución, orienta sus políticas según los cuatro principios y establece un poder ético independiente.',
    },
    fr: {
      term: 'État éthique',
      definition:
        'Modèle d’État qui inscrit les trois interdits dans la Constitution, oriente sa politique selon les quatre principes et institue un pouvoir éthique indépendant.',
    },
    de: {
      term: 'Ethischer Staat',
      definition:
        'Modell eines Staates, der die drei Verbote in der Verfassung verankert, seine Politik an den vier Prinzipien ausrichtet und eine unabhängige Gewalt für die ethische Kontrolle einrichtet.',
    },
    pt: {
      term: 'Estado Ético',
      definition:
        'Modelo de Estado que incorpora as três proibições à Constituição, orienta suas políticas pelos quatro princípios e institui um poder ético independente.',
    },
    zh: {
      term: '伦理国家',
      definition: '一种国家构想。它把三条禁令写入宪法，以四项原则指导公共政策，并设立独立的伦理监督权。',
    },
    ar: {
      term: 'الدولة الأخلاقية',
      definition:
        'نموذج لدولة تُثبِت المحظورات الثلاثة في دستورها، وتسترشد بالمبادئ الأربعة في سياساتها، وتنشئ سلطة أخلاقية مستقلة.',
    },
    hi: {
      term: 'नैतिक राज्य',
      definition:
        'राज्य का एक प्रस्तावित स्वरूप। इसमें तीनों निषेध संविधान का हिस्सा हैं, चार सिद्धांत नीति की दिशा तय करते हैं और नैतिक निगरानी के लिए शासन की एक स्वतंत्र शाखा है।',
    },
  },
  {
    ru: {
      term: 'Цифровой щит',
      definition:
        'Ежедневная практика (1 мин): перед касанием экрана спросить себя — осознанный выбор или бегство от тишины?',
    },
    en: {
      term: 'Digital Shield',
      definition:
        'A daily one-minute practice. Before touching a screen, ask yourself, “Am I choosing this deliberately or trying to escape the silence?”',
    },
    es: {
      term: 'Escudo digital',
      definition:
        'Práctica diaria de un minuto. Antes de tocar una pantalla, pregúntate «¿Lo elijo conscientemente o estoy huyendo del silencio?».',
    },
    fr: {
      term: 'Bouclier numérique',
      definition:
        'Un exercice quotidien d’une minute. Avant de toucher l’écran, demandez-vous « Est-ce un choix conscient ou une façon de fuir le silence ? »',
    },
    de: {
      term: 'Digitaler Schild',
      definition:
        'Eine Minute am Tag. Bevor du den Bildschirm berührst, frag dich: „Entscheide ich mich bewusst dafür oder fliehe ich vor der Stille?“',
    },
    pt: {
      term: 'Escudo Digital',
      definition:
        'Prática diária de um minuto. Antes de tocar na tela, pergunte a si mesmo se é uma escolha consciente ou uma fuga do silêncio.',
    },
    zh: { term: '数字盾牌', definition: '每天练习一分钟。触碰屏幕前，问问自己：“这是我有意识的选择，还是我在逃避安静？”' },
    ar: {
      term: 'الدرع الرقمي',
      definition: 'تمرين يومي يستغرق دقيقة. قبل أن تلمس الشاشة اسأل نفسك «هل أختار هذا عن وعي أم أهرب من الصمت؟»',
    },
    hi: {
      term: 'डिजिटल ढाल',
      definition: 'हर दिन एक मिनट का अभ्यास। स्क्रीन छूने से पहले ख़ुद से पूछें, “क्या यह मेरा सोचा-समझा चुनाव है या मैं ख़ामोशी से बचना चाहता हूँ?”',
    },
  },
  {
    ru: {
      term: 'Соборность',
      definition:
        'Русская философская концепция: единство во множестве, где личность свободна, но её свобода расцветает в общении и общем служении.',
    },
    en: {
      term: 'Sobornost',
      definition:
        'A Russian philosophical idea of unity in diversity. Each person is free, and that freedom can flourish in relationships and service alongside others.',
    },
    es: {
      term: 'Sobornost',
      definition:
        'Concepto de la filosofía rusa que expresa la unidad en la diversidad. Cada persona es libre, y esa libertad crece en la relación con los demás y en el servicio compartido.',
    },
    fr: {
      term: 'Sobornost',
      definition:
        'Idée de la philosophie russe qui associe l’unité à la diversité. Chacun est libre et cette liberté s’épanouit dans les liens avec les autres et le service commun.',
    },
    de: {
      term: 'Sobornost',
      definition:
        'Ein Gedanke der russischen Philosophie über Einheit in Vielfalt. Jeder Mensch ist frei, und diese Freiheit entfaltet sich im Austausch mit anderen und im gemeinsamen Dienst.',
    },
    pt: {
      term: 'Sobornost',
      definition:
        'Conceito russo de unidade na diversidade. Cada pessoa é livre e sua liberdade floresce na convivência e no serviço em comum.',
    },
    zh: {
      term: '自由共融（sobornost）',
      definition: '俄罗斯哲学中关于多样性与共同体的思想。每个人都是自由的，这份自由在彼此交往和共同服务他人的过程中得到充分发展。',
    },
    ar: {
      term: 'السوبورنوست',
      definition:
        'فكرة في الفلسفة الروسية تجمع بين الوحدة والتنوّع. كلّ إنسان حرّ وتزدهر حرّيته في التواصل مع الآخرين والعمل معهم في خدمة الغير.',
    },
    hi: {
      term: 'सोबोर्नोस्त',
      definition:
        'रूसी दर्शन में अनेकता में एकता का विचार। हर व्यक्ति स्वतंत्र है और उसकी स्वतंत्रता दूसरों के साथ संवाद और मिलकर सेवा करने से फलती-फूलती है।',
    },
  },
  {
    ru: {
      term: 'Ubuntu',
      definition:
        'В ряде традиций юга Африки о человеке говорят через его отношения с другими. Один из вопросов для общины — как сохранить эту связь, если человек отказывается подчиниться большинству.',
    },
    en: {
      term: 'Ubuntu',
      definition:
        'Several traditions in southern Africa describe personhood through relationships with others. How can a community preserve those bonds when someone refuses to follow the majority?',
    },
    es: {
      term: 'Ubuntu',
      definition:
        'Varias tradiciones del sur de África entienden a la persona a través de sus relaciones. ¿Cómo conservar esos vínculos cuando alguien se niega a seguir a la mayoría?',
    },
    fr: {
      term: 'Ubuntu',
      definition:
        'Plusieurs traditions d’Afrique australe abordent ce qui fait de nous des êtres humains à travers nos liens avec les autres. Comment préserver ces liens quand une personne refuse de se plier à la volonté de la majorité ?',
    },
    de: {
      term: 'Ubuntu',
      definition:
        'In mehreren Traditionen des südlichen Afrikas wird das Menschsein aus den Beziehungen zu anderen verstanden. Wie kann eine Gemeinschaft diese Bindungen wahren, wenn jemand sich weigert, der Mehrheit zu folgen?',
    },
    pt: {
      term: 'Ubuntu',
      definition:
        'Em várias tradições do sul da África, entende-se a pessoa a partir das relações com os outros. Como a comunidade pode preservar esses laços quando alguém se recusa a seguir a maioria?',
    },
    zh: {
      term: 'Ubuntu',
      definition:
        '在非洲南部的一些传统中，人们通过人与人之间的关系来理解何以为人。当一个人拒绝服从多数时，社群怎样才能维系这种联系？',
    },
    ar: {
      term: 'أوبونتو',
      definition:
        'تتناول تقاليد عديدة في جنوب القارة الأفريقية معنى أن يكون المرء إنسانًا من خلال علاقاته بالآخرين. فكيف تصون الجماعة هذه الروابط إذا رفض أحد أفرادها الخضوع للأغلبية؟',
    },
    hi: {
      term: 'उबुन्टू',
      definition:
        'अफ़्रीका के दक्षिणी हिस्से की कई परंपराओं में मनुष्य को उसके रिश्तों के ज़रिए समझा जाता है। अगर कोई बहुमत की बात मानने से इनकार करे तो समुदाय इन रिश्तों को कैसे बनाए रख सकता है?',
    },
  },
  {
    ru: {
      term: 'Общее дело',
      definition:
        'Концепция Николая Фёдорова: добровольное объединение человечества для преодоления смерти, хаоса и раздора — не государственный проект, а общее дело.',
    },
    en: {
      term: 'Common Task',
      definition:
        'Nikolai Fyodorov imagined humanity voluntarily working together to overcome death, chaos and discord. In the Spiral, everyone decides whether to take part, without a state mandate.',
    },
    es: {
      term: 'Causa común',
      definition:
        'Propuesta de Nikolái Fiódorov de unir voluntariamente a la humanidad para superar la muerte, el caos y la discordia. La iniciativa corresponde a las personas, sin que el Estado la imponga.',
    },
    fr: {
      term: 'Œuvre commune',
      definition:
        'Nikolaï Fiodorov imaginait que l’humanité s’unirait librement pour vaincre la mort, le chaos et la discorde. Pour la Spirale, la décision de s’engager appartient à chacun, sans intervention de l’État.',
    },
    de: {
      term: 'Gemeinsame Aufgabe',
      definition:
        'Nikolai Fjodorows Idee, dass sich die Menschen freiwillig zusammenschließen, um Tod, Chaos und Zwietracht zu überwinden. Für die Spirale bleibt die Beteiligung am gemeinsamen Vorhaben frei von staatlichem Zwang.',
    },
    pt: {
      term: 'Tarefa comum',
      definition:
        'Nikolai Fiódorov imaginou a união voluntária da humanidade para superar a morte, o caos e a discórdia. Para a Espiral, a participação depende da escolha de cada pessoa, sem imposição do Estado.',
    },
    zh: {
      term: '共同事业',
      definition:
        '尼古拉·费奥多罗夫设想，人类自愿联合起来，共同克服死亡、混乱与纷争。在螺旋看来，参与这样的事业由每个人自己决定，国家不得强求。',
    },
    ar: {
      term: 'العمل المشترك',
      definition:
        'فكرة نيكولاي فيودوروف أن يتّحد البشر طوعًا للتغلّب على الموت والفوضى والشقاق. وفي تصوّر اللولب يقرّر كل إنسان المشاركة بحرّية من دون إلزام من الدولة.',
    },
    hi: {
      term: 'साझा काम',
      definition:
        'निकोलाई फ़्योदोरोव का विचार था कि मृत्यु, अराजकता और कलह पर विजय पाने के लिए मानवता अपनी इच्छा से एकजुट हो। सर्पिल के अनुसार भाग लेने का फ़ैसला हर व्यक्ति का अपना है, राज्य इसे थोप नहीं सकता।',
    },
  },
];
