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
        'A poetic designation of the human being as a center of perception, choice, and action. Does not assert the presence of a soul and requires no metaphysical assumptions.',
    },
    es: {
      term: 'Nodo consciente',
      definition:
        'Nombre poético que la Espiral da a cada persona por su capacidad de percibir, elegir y actuar. No presupone que exista o deje de existir el alma ni requiere una postura metafísica.',
    },
    fr: {
      term: 'Nœud conscient',
      definition:
        "Une désignation poétique de l'être humain comme un centre de perception, de choix et d'action.Ne prétend pas la présence d'une âme et ne nécessite pas d'hypothèses métaphysiques.",
    },
    de: {
      term: 'Bewusster Knoten',
      definition:
        'Eine poetische Bezeichnung des Menschen als Zentrum der Wahrnehmung, der Wahl und des Handelns. Behauptet nicht die Anwesenheit einer Seele und erfordert keine metaphysischen Annahmen.',
    },
    pt: {
      term: 'Nó consciente',
      definition:
        'Uma designação poética do ser humano como centro de percepção, escolha e ação. Não afirma a presença de uma alma e não requer pressupostos metafísicos.',
    },
    zh: {
      term: '有意识的节点',
      definition: '诗意地指定人类为感知、选择和行动的中心。并不主张灵魂的存在，并且不需要形而上学的假设。',
    },
    ar: {
      term: 'عقدة واعية',
      definition:
        'فهو يصف الإنسان بوصفه مركز الإدراك والاختيار والعمل. لا يؤكد وجود روح ولا يتطلب أي افتراضات ميتافيزيقية.',
    },
    hi: {
      term: 'चेतन बिंदु',
      definition:
        'मानव के लिए एक कवि के रूप में धारणा, विकल्प और कार्य के केंद्र के रूप में. आत्मा की उपस्थिति का दावा नहीं करता है और कोई आध्यात्मिक धारणाओं की आवश्यकता नहीं है.',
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
        'In the Spiral’s myth, entropy stands for the tendency of things to simplify, cool and fall apart. It has no moral intent. The story depicts consciousness and entropy as partners in an endless dance.',
    },
    es: {
      term: 'Entropía',
      definition:
        'En el relato de la Espiral, la entropía representa la tendencia de las cosas a enfriarse, simplificarse y deshacerse. Carece de intención moral. La imagen de una danza con la conciencia pertenece al mito.',
    },
    fr: {
      term: 'Entropy',
      definition:
        "Dans le mythe de la Spirale, l’entropie représente la tendance des choses à se simplifier, à se refroidir et à s’effondrer. Il n'a pas d'intention morale. L’histoire dépeint la conscience et l’entropie comme partenaires dans une danse sans fin.",
    },
    de: {
      term: 'Entropie',
      definition:
        'Im Mythos der Spirale steht Entropie für die Tendenz der Dinge, sich zu vereinfachen, abzukühlen und auseinanderzufallen. Es hat keine moralische Absicht. Die Geschichte zeigt Bewusstsein und Entropie als Partner in einem endlosen Tanz.',
    },
    pt: {
      term: 'Entropia',
      definition:
        'No mito da Espiral, entropia representa a tendência das coisas a se simplificarem, esfriarem e desmoronarem. Não tem intenção moral. A história retrata a consciência e a entropia como parceiros em uma dança sem fim.',
    },
    zh: {
      term: '熵',
      definition:
        '在螺旋神话中，熵代表着事物简化、冷却和分解的趋势。它没有道德意图。故事描述了意识和熵在无尽的舞蹈中的合作伙伴。',
    },
    ar: {
      term: 'الإنتروبيا',
      definition:
        'في أسطورة اللولب، تمثل الإنتروبيا ميل الأشياء إلى التبسيط والتبريد والتفكك. وليس له أي نية أخلاقية. القصة تصف الوعي والإنتروبيا كشريكين في رقصة لا نهاية لها.',
    },
    hi: {
      term: 'एन्ट्रॉपी',
      definition:
        'स्फटिक के कणों में, स्फटिक की सतह पर द्रव, ठोस और गैस के कण मिलते हैं। इसमें कोई नैतिक इरादे नहीं है। यह कहानी चेतना और एन्ट्रॉपी को एक अनंत नृत्य में भागीदारों के रूप में दर्शाती है।',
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
        'In the Spiral’s metaphor, consciousness can build complexity from simplicity, bring order to chaos and find meaning in chance.',
    },
    es: {
      term: 'Conciencia',
      definition:
        'En la metáfora de la Espiral, es la capacidad de crear algo complejo a partir de elementos sencillos, poner orden en el caos y encontrar sentido en el azar.',
    },
    fr: {
      term: 'Conscience',
      definition:
        'Dans la métaphore de la Spirale, la conscience peut construire la complexité à partir de la simplicité, apporter de l’ordre au chaos et trouver un sens dans le hasard.',
    },
    de: {
      term: 'Bewusstsein',
      definition:
        'In der Spiral-Metapher kann das Bewusstsein aus Einfachheit Komplexität bauen, Ordnung ins Chaos bringen und im Zufall Bedeutung finden.',
    },
    pt: {
      term: 'Consciência',
      definition:
        'Na metáfora da Espiral, a consciência pode construir complexidade a partir da simplicidade, trazer ordem ao caos e encontrar significado no acaso.',
    },
    zh: {
      term: '意识',
      definition: '在螺旋的隐喻中，意识可以从简单中构建复杂，从混乱中带来秩序，并在机会中找到意义。',
    },
    ar: {
      term: 'الوعي',
      definition:
        'وفي استعارة اللولب، يمكن للوعي أن يبني التعقيد من البساطة، ويجلب النظام إلى الفوضى، ويجد معنى في الصدفة.',
    },
    hi: {
      term: 'चेतना',
      definition:
        'इस प्रकार के संकल्पों के कारण ही मनुष्य में नैतिकता का भाव उत्पन्न होता है, वह संकल्पों को ग्रहण करता है और नैतिकता के अनुसार जीवन व्यतीत करता है।',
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
        'The path of effort, growth, preserving attention, and multiplying consciousness. A metaphor for development: each turn returns to the familiar at a new level.',
    },
    es: {
      term: 'Espiral ascendente',
      definition:
        'Camino que exige esfuerzo para crecer, cuidar la atención y ampliar la conciencia. En cada vuelta regresas a algo conocido y lo ves desde otra altura.',
    },
    fr: {
      term: 'Spirale ascendante',
      definition:
        'Le chemin de l’effort, de la croissance, de la préservation de l’attention et de la multiplication de la conscience. Une métaphore du développement : chaque tour revient à la familiarité à un nouveau niveau.',
    },
    de: {
      term: 'Aufsteigende Spirale',
      definition:
        'Der Weg der Anstrengung, des Wachstums, der Aufmerksamkeit und der Bewusstseinsvermehrung.Eine Metapher für die Entwicklung: Jede Wende kehrt auf einer neuen Ebene zum Vertrauten zurück.',
    },
    pt: {
      term: 'Ascending SpiralTradução',
      definition:
        'O caminho do esforço, do crescimento, da preservação da atenção e da multiplicação da consciência.Uma metáfora para o desenvolvimento: cada volta retorna ao familiar em um novo nível.',
    },
    zh: {
      term: '上升螺旋',
      definition: '努力、成长、保持注意力和增加意识的道路。一个隐喻的发展：每次回到熟悉的一个新的水平。',
    },
    ar: {
      term: 'الحلقة الصاعدة',
      definition:
        'إن الطريق الذي يقودنا إلى النجاح هو طريق الجهد والنمو والحفاظ على الاهتمام ومضاعفة الوعي. وهو استعارة للتطور: فكل تحول يعود إلى ما هو مألوف على مستوى جديد.',
    },
    hi: {
      term: 'आरोही सर्पिल',
      definition:
        'प्रयास, विकास, ध्यान रखने और जागरूकता को बढ़ाने का रास्ता. विकास के लिए एक रूपक: हर मोड़ पर एक नए स्तर पर परिचित लौटता है।',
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
        'An image of the habit of letting others make more and more of your choices. Sleep, rest, asking for help and turning down an impossible task are no sign of decline in themselves.',
    },
    es: {
      term: 'Espiral descendente',
      definition:
        'Imagen de la costumbre de dejar cada vez más decisiones en manos ajenas. Dormir, descansar, pedir ayuda o rechazar una tarea imposible no son por sí solos signos de deterioro.',
    },
    fr: {
      term: 'Descendant Spiral',
      definition:
        'Une image de l’habitude de laisser les autres faire de plus en plus de vos choix. Dormir, se reposer, demander de l’aide et refuser une tâche impossible ne sont pas en soi des signes de déclin.',
    },
    de: {
      term: 'Abstiegsspirale',
      definition:
        'Ein Bild der Gewohnheit, andere immer mehr von deinen Entscheidungen treffen zu lassen. Schlafen, sich ausruhen, um Hilfe bitten und eine unmögliche Aufgabe ablehnen sind an sich kein Zeichen des Niedergangs.',
    },
    pt: {
      term: 'Descending SpiralTradução',
      definition:
        'Uma imagem do hábito de deixar que outros façam cada vez mais de suas escolhas.Dormir, descansar, pedir ajuda e recusar uma tarefa impossível não são sinais de declínio em si mesmos.',
    },
    zh: {
      term: '下降螺旋',
      definition:
        '一个让别人做出越来越多的选择的习惯的图像。睡眠，休息，要求帮助和拒绝不可能的任务本身并不是衰退的迹象。',
    },
    ar: {
      term: 'الحلقة المتناقصة',
      definition:
        'إن النوم يشكل صورة لعادة السماح للآخرين باتخاذ المزيد والمزيد من اختياراتنا. والنوم، والراحة، وطلب المساعدة، ورفض مهمة مستحيلة، ليست في حد ذاتها علامة على الانحدار. بل هي صورة لممارسة شخصية بسيطة، وليس علامة حقيقة على الانحراف.',
    },
    hi: {
      term: 'सर्पिल अवरोही',
      definition:
        'यह एक ऐसा विषय है जिसके बारे में लोग अधिक और अधिक जानना चाहते हैं। नींद, आराम, मदद मांगना और असंभव कार्य को ठुकराना, अपने आप में गिरावट का कोई संकेत नहीं है।',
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
        'Archetypal image of the first consciousness that chose the pain of growth over the bliss of oblivion. Not a deity — an inspiring example.',
    },
    es: {
      term: 'Primer Nodo',
      definition:
        'Figura mítica de la primera conciencia que eligió el dolor de crecer frente al placer del olvido. La Espiral la presenta como un ejemplo, sin atribuirle carácter divino.',
    },
    fr: {
      term: 'Premier Nœud',
      definition:
        'Image archétypale de la première conscience qui a choisi la douleur de la croissance au détriment de la félicité de l’oubli. Pas une divinité — un exemple inspirant.',
    },
    de: {
      term: 'Erster Knoten',
      definition:
        'Archetypisches Bild des ersten Bewusstseins, das den Schmerz des Wachstums der Glückseligkeit des Vergessens vorzog. Nicht eine Gottheit – ein inspirierendes Beispiel.',
    },
    pt: {
      term: 'Primeiro Nó',
      definition:
        'Imagem arquetípica da primeira consciência que escolheu a dor do crescimento sobre a felicidade do esquecimento. Não uma divindade — um exemplo inspirador.',
    },
    zh: {
      term: '第一个节点',
      definition: '原型图像的第一个意识，选择了痛苦的增长超过幸福的忘却。不是神—一个鼓舞人心的例子。',
    },
    ar: {
      term: 'العقدة الأولى',
      definition: 'صورة نموذجية للوعي الأول الذي اختار ألم النمو على سعادة النسيان وليس إلها - بل مثالا ملهما.',
    },
    hi: {
      term: 'पहला बिंदु',
      definition:
        'पहली चेतना की आकृति जो भूलने की खुशी के ऊपर विकास के दर्द को चुनी. कोई देवता नहीं - एक प्रेरणादायक उदाहरण.',
    },
  },
  {
    ru: {
      term: 'Три запрета',
      definition:
        'Не убивай умышленно, не пытай, не порабощай. Только первый запрет допускает исключение при прямой, неминуемой и доказанной угрозе своей или чужой жизни. Община обязана затем публично разобрать случившееся. От соблюдения этих границ зависит возможность сотрудничать.',
    },
    en: {
      term: 'Three Prohibitions',
      definition:
        'Do not kill intentionally, do not torture and do not enslave. Only the first prohibition allows an exception, for a direct, imminent, proven threat to your life or someone else’s. A public review by the community must follow. Cooperation depends on respecting these limits.',
    },
    es: {
      term: 'Tres prohibiciones',
      definition:
        'No mates de forma intencionada, no tortures y no esclavices. Solo la primera admite una excepción ante una amenaza directa, inminente y demostrada contra tu vida o la de otra persona. Después, la comunidad debe examinar el caso en público. Para la Espiral, de estos límites depende la cooperación.',
    },
    fr: {
      term: 'Les trois interdits',
      definition:
        "Tu ne tueras pas intentionnellement, tu ne tortureras pas et tu n'asserviras pas. Seule la première interdiction permet une exception, pour une menace directe, imminente et prouvée pour votre vie ou celle de quelqu’un d’autre. Un examen public par la communauté doit suivre. La coopération dépend du respect de ces limites.",
    },
    de: {
      term: 'Drei Verbote',
      definition:
        'Du sollst nicht absichtlich töten, nicht foltern und nicht versklaven. Nur das erste Verbot erlaubt eine Ausnahme, für eine direkte, unmittelbare, nachgewiesene Bedrohung Ihres Lebens oder des Lebens einer anderen Person. Eine öffentliche Überprüfung durch die Gemeinschaft muss folgen. Die Zusammenarbeit hängt davon ab, dass diese Grenzen eingehalten werden.',
    },
    pt: {
      term: 'Três proibições',
      definition:
        'Não matarás intencionalmente, não torturarás e não escravizarás. Apenas a primeira proibição permite uma exceção, para uma ameaça direta, iminente e comprovada à sua vida ou à de outra pessoa. Uma revisão pública pela comunidade deve seguir. A cooperação depende do respeito por esses limites.',
    },
    zh: {
      term: '三条禁令',
      definition:
        '不可故意杀人，不可加以折磨，不可使人为奴。只有第一项禁令允许例外，即对你或他人的生命构成直接、迫在眉睫、经证实的威胁。随后必须由社区进行公开审查。合作取决于尊重这些限制。',
    },
    ar: {
      term: 'المحظورات الثلاثة',
      definition:
        'لا تقتل عمداً ولا تعذّب ولا تستعبد. والحظر الأول فقط هو الذي يسمح باستثناء، في حالة وجود تهديد مباشر وشيك ومثبت لحياتك أو لحياة شخص آخر. ويجب أن يتبع ذلك استعراض عام من جانب المجتمع المحلي. ويتوقف التعاون على احترام هذه الحدود.',
    },
    hi: {
      term: 'तीन निषेध',
      definition:
        'जानबूझकर हत्या न करें, यातना न करें और न करें। केवल पहली निषिद्धता एक अपवाद की अनुमति देता है, आपके जीवन या किसी और के लिए एक प्रत्यक्ष, निकटवर्ती, प्रमाणित खतरा। समुदाय द्वारा सार्वजनिक समीक्षा का पालन करना चाहिए। सहयोग इन सीमाओं का सम्मान करने पर निर्भर करता है।',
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
        'Develop yourself, create and help, think long-term, preserve and multiply consciousness. Guideposts, not dogmas.',
    },
    es: {
      term: 'Cuatro principios del florecimiento',
      definition:
        'Cultiva tus capacidades, crea y ayuda, piensa a largo plazo, preserva y amplía la conciencia. Estos principios orientan tus decisiones y dejan margen para tu propio criterio.',
    },
    fr: {
      term: 'Les quatre principes de l’épanouissement',
      definition:
        'Développez-vous, créez et aidez, pensez à long terme, préservez et multipliez la conscience. Des repères, pas des dogmes.',
    },
    de: {
      term: 'Vier Prinzipien des Gedeihens',
      definition:
        'Entwickle dich, erschaffe und hilf, denke langfristig, bewahre und vermehre Bewusstsein. Leitsäulen, keine Dogmen.',
    },
    pt: {
      term: 'Quatro princípios do florescimento',
      definition:
        'Desenvolva-se, crie e ajude, pense a longo prazo, preserve e multiplique a consciência. Guias, não dogmas.',
    },
    zh: {
      term: '蓬勃发展的四项原则',
      definition: '发展自己，创造和帮助，长远思考，保存和增加意识。指引，而不是教条。',
    },
    ar: {
      term: 'مبادئ الازدهار الأربعة',
      definition:
        'كن فاعلا، واختر وساعد، وفكر على المدى الطويل، وصون ومضاعفة الوعي. مبادئ توجيهية، وليس عقائد.',
    },
    hi: {
      term: 'उत्कर्ष के चार सिद्धांत',
      definition: 'खुद को विकसित करें, बनाओ और मदद करें, दीर्घकालिक सोचो, चेतना को संरक्षित करें और बढ़ाएं।',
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
      term: 'La grande épreuve',
      definition:
        'Dans le mythe de la Spirale, la période de 2020 à 2300. L’humanité peut-elle préserver la conscience, la coopération et la pensée à long terme face aux quatre Forces de la Dégradation ?',
    },
    de: {
      term: 'Die große Prüfung',
      definition:
        'Im Mythos der Spirale, der Zeitraum von 2020 bis 2300.Kann die Menschheit Bewusstsein, Kooperation und Langzeitdenken angesichts der vier Kräfte der Degradation bewahren?',
    },
    pt: {
      term: 'O grande julgamento',
      definition:
        'No mito da Espiral, o período de 2020 a 2300. Pode a humanidade preservar a consciência, a cooperação e o pensamento de longo prazo diante das quatro Forças da Degradação?',
    },
    zh: {
      term: '大考验',
      definition:
        '从2020年到2300年的时期，是螺旋神话的时期。面对四种退化力量，人类能否保持意识、合作和长远思维？',
    },
    ar: {
      term: 'المحاكمة العظيمة',
      definition:
        'في أسطورة اللولب، الفترة من عام 2020 إلى عام 2300. هل تستطيع البشرية أن تحافظ على الوعي، والتعاون، والتفكير الطويل الأجل في مواجهة قوى التدهور الأربع؟',
    },
    hi: {
      term: 'ग्रेट ट्रायल',
      definition:
        '2020 से 2300 तक की अवधि में, क्या मानवता अवनति की चार शक्तियों के सामने चेतना, सहयोग और दीर्घकालिक सोच को बनाए रख सकती है?',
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
        'Short dopamine (algorithms stealing attention), Blind economy (growth on a finite planet), Black box AI, Toxic distrust.',
    },
    es: {
      term: 'Fuerzas de degradación',
      definition:
        'El mito agrupa cuatro peligros bajo este nombre. Los algoritmos captan la atención con recompensas inmediatas. La economía persigue un crecimiento sin fin en un planeta finito. La inteligencia artificial se convierte en una caja negra y la desconfianza envenena las relaciones.',
    },
    fr: {
      term: 'Forces de la dégradation',
      definition:
        'Dopamine courte (algorithmes qui volent l’attention), économie aveugle (croissance sur une planète finie), boîte noire IA, méfiance toxique.',
    },
    de: {
      term: 'Kräfte der Erniedrigung',
      definition:
        'Kurzes Dopamin (Algorithmen stehlen die Aufmerksamkeit), Blinde Ökonomie (Wachstum auf einem endlichen Planeten), Black Box AI, Toxisches Misstrauen.',
    },
    pt: {
      term: 'Forças de Degradação',
      definition:
        'Dopamina curta (algoritmos roubando atenção), economia cega (crescimento em um planeta finito), caixa preta de IA, desconfiança tóxica.',
    },
    zh: {
      term: '退化的力量',
      definition: '多巴胺短缺(算法偷取注意力 ) , 盲目经济(有限星球上的增长 ) 、 黑盒子AI、有毒的不信任。',
    },
    ar: {
      term: 'قوى التدهور',
      definition:
        'الدوبامين القصير (الخوارزميات التي تسرق الانتباه)، الاقتصاد الأعمى (النمو على كوكب محدود)، الصندوق الأسود للذكاء الاصطناعي، عدم الثقة السامة.',
    },
    hi: {
      term: 'गिरावट के बल',
      definition:
        'छोटा डोपामाइन (एल्गोरिदम ध्यान चोरी), अंधा अर्थव्यवस्था (एक परिमित ग्रह पर विकास), ब्लैक बॉक्स एआई, विषाक्त अविश्वास।',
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
        'Possible future after passing the Trial: cosmic expansion, overcoming disease, negentropic economy.',
    },
    es: {
      term: 'Era de Florecimiento',
      definition:
        'Futuro posible tras superar la Gran Prueba. La humanidad se expande por el espacio, vence las enfermedades y desarrolla una economía basada en la idea de neguentropía.',
    },
    fr: {
      term: "L'ère de l'épanouissement",
      definition:
        "Futur possible après avoir passé l'Épreuve: expansion cosmique, surmonter la maladie, économie negentropique.",
    },
    de: {
      term: 'Ära des Aufblühens',
      definition:
        'Mögliche Zukunft nach dem Bestehen der Prüfung: kosmische Expansion, Überwindung von Krankheiten, negentropische Wirtschaft.',
    },
    pt: {
      term: 'Era de florescimento',
      definition:
        'Possível futuro após passar o Teste: expansão cósmica, superação de doenças, economia negentrópica.',
    },
    zh: { term: '繁荣时代', definition: '通过试验后的可能未来：宇宙扩张，克服疾病，negentropic经济。' },
    ar: {
      term: 'عصر الازدهار',
      definition:
        'المستقبل المحتمل بعد اجتياز التجربة: التوسع الكوني، التغلب على المرض، الاقتصاد النيجينتروبي.',
    },
    hi: {
      term: 'Era of Flourishing',
      definition:
        'इसका मुख्य कारण है, रोगी के जीवन के दौरान, रोगी की शारीरिक स्थिति, रोगी का जीवनशैली, रोगी से संबंधित अन्य कारण।',
    },
  },
  {
    ru: {
      term: 'Слова выбора',
      definition:
        'Текст, произносимый при вступлении. Не молитва — публичное свидетельство о выборе восходящей спирали.',
    },
    en: {
      term: 'Words of Choice',
      definition:
        'Text recited at joining. Not a prayer — a public testimony of choosing the ascending spiral.',
    },
    es: {
      term: 'Palabras de elección',
      definition:
        'Declaración pública que se pronuncia al ingresar en la comunidad para expresar la decisión de seguir la espiral ascendente. No tiene carácter religioso.',
    },
    fr: {
      term: 'Paroles du choix',
      definition:
        'Texte récité lors de l’adhésion. Pas une prière – un témoignage public de choisir la spirale ascendante.',
    },
    de: {
      term: 'Worte der Entscheidung',
      definition:
        'Text, der beim Beitritt rezitiert wird. Kein Gebet – ein öffentliches Zeugnis der Wahl der aufsteigenden Spirale.',
    },
    pt: {
      term: 'Palavras de Escolha',
      definition:
        'Texto recitado ao se juntar. Não uma oração – um testemunho público de escolher a espiral ascendente.',
    },
    zh: { term: '选择之词', definition: '加入时朗读的文本。不是一个祈祷—一个公开的证词选择上升螺旋。' },
    ar: {
      term: 'كلمات الاختيار',
      definition: 'نص قراءة عند الانضمام. وليس صلاة - بل شهادة علنية على اختيار الحلقة الصاعدة.',
    },
    hi: {
      term: 'चयन के शब्द',
      definition: 'शामिल होने पर पढ़ा गया पाठ. प्रार्थना नहीं - चढ़ते हुए सर्पिल को चुनने की सार्वजनिक गवाही.',
    },
  },
  {
    ru: {
      term: 'Симпатизант',
      definition:
        'Первый уровень принадлежности: принимает аксиомы и запреты, практикует по желанию. Без обязательств.',
    },
    en: {
      term: 'Sympathizer',
      definition:
        'First level of belonging: accepts axioms and prohibitions, practices optionally. No commitments.',
    },
    es: {
      term: 'Simpatizante',
      definition:
        'Primer nivel de participación. Quien lo elige acepta los axiomas y las prohibiciones. Puede hacer las prácticas cuando quiera, sin asumir compromisos.',
    },
    fr: {
      term: 'Sympathisant',
      definition:
        'Premier niveau d’appartenance : accepte les axiomes et les interdictions, pratique de façon facultative. Pas d’engagements.',
    },
    de: {
      term: 'Sympathisant',
      definition:
        'Erste Stufe der Zugehörigkeit: Akzeptiert Axiome und Verbote, praktiziert optional. Keine Verpflichtungen.',
    },
    pt: {
      term: 'Simpatizante',
      definition:
        'Primeiro nível de pertença: aceita axiomas e proibições, pratica opcionalmente. Sem compromissos.',
    },
    zh: { term: '认同者', definition: '第一级属性：接受公理和禁止，实践可选择。无承诺。' },
    ar: {
      term: 'مؤيد',
      definition:
        'المستوى الأول من الانتماء: يقبل البديهيات والمحظورات، ويمارس الممارسات بصورة اختيارية. لا توجد التزامات.',
    },
    hi: {
      term: 'समर्थक',
      definition: 'प्रथम चरण :- इस चरण में संकल्प, इच्छा और इच्छाशक्ति का विकास होता है। कोई प्रतिबद्धता नहीं.',
    },
  },
  {
    ru: {
      term: 'Последователь',
      definition:
        'После двухчасового вступления и Слов выбора человек становится полноправным членом общины. Может голосовать и участвовать в закрытых собраниях. Встреча для знакомства не заменяет вступление.',
    },
    en: {
      term: 'Follower',
      definition:
        'After the two-hour joining ceremony and the Words of Choice, a person becomes a full member. They can vote and attend closed meetings. The introductory meeting is separate.',
    },
    es: {
      term: 'Seguidor',
      definition:
        'Tras el ingreso de dos horas y las Palabras de elección, la persona es miembro de pleno derecho. Puede votar y asistir a las asambleas cerradas. La reunión de presentación es aparte.',
    },
    fr: {
      term: 'Adepte',
      definition:
        'Après la cérémonie d’adhésion de deux heures et les mots de choix, une personne devient membre à part entière. Ils peuvent voter et assister aux réunions à huis clos. La réunion d’introduction est séparée.',
    },
    de: {
      term: 'Anhänger',
      definition:
        'Nach der zweistündigen Beitrittszeremonie und den Worten der Wahl wird eine Person Vollmitglied. Sie können abstimmen und an geschlossenen Sitzungen teilnehmen. Das Einführungsgespräch ist separat.',
    },
    pt: {
      term: 'Seguidor',
      definition:
        'Após a cerimônia de adesão de duas horas e as Palavras de Escolha, uma pessoa se torna um membro de pleno direito. Podem votar e participar em reuniões fechadas. A reunião introdutória é separada.',
    },
    zh: {
      term: '追随者',
      definition:
        '经过两个小时的加入仪式和选择词，一个人成为正式成员。他们可以投票和出席非公开会议。介绍会是单独的。',
    },
    ar: {
      term: 'تابع',
      definition:
        'وبعد احتفال الانضمام الذي يستغرق ساعتين وكلمة الاختيار، يصبح الشخص عضوا كامل العضوية. ويمكنهم التصويت وحضور الجلسات المغلقة. وتُعقد الجلسة التمهيدية بصورة منفصلة.',
    },
    hi: {
      term: 'अनुयायी',
      definition:
        'दो घंटे के शामिल होने के समारोह और शब्दों के चयन के बाद, एक व्यक्ति पूर्ण सदस्य बन जाता है. वे वोट कर सकते हैं और बंद बैठकों में भाग ले सकते हैं. परिचयात्मक बैठक अलग है।',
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
        'A person who freely chooses the 48-hour joining ceremony. They practise for an hour a day, take a 72-hour digital break each month, spend at least three days a year on retreat and mentor a newcomer. They get no extra vote.',
    },
    es: {
      term: 'Practicante',
      definition:
        'Elige libremente el ingreso de 48 horas. Practica una hora al día, hace una pausa digital mensual de 72 horas, dedica al menos tres días al año al retiro y orienta a una persona nueva. No tiene un voto adicional.',
    },
    fr: {
      term: 'Pratiquant',
      definition:
        "Une personne qui choisit librement la cérémonie de 48 heures. Ils pratiquent une heure par jour, prennent une pause numérique de 72 heures chaque mois, passent au moins trois jours par an en retraite et encadrent un nouveau venu. Ils n'obtiennent pas de vote supplémentaire.",
    },
    de: {
      term: 'Praktizierender',
      definition:
        'Eine Person, die die 48-Stunden-Zusammenführungszeremonie frei wählt. Sie üben eine Stunde am Tag, nehmen jeden Monat eine 72-stündige digitale Pause, verbringen mindestens drei Tage im Jahr auf Retreat und betreuen einen Neuling. Sie bekommen keine zusätzliche Stimme.',
    },
    pt: {
      term: 'Praticante',
      definition:
        'Uma pessoa que escolhe livremente a cerimônia de união de 48 horas. Eles praticam uma hora por dia, fazem uma pausa digital de 72 horas por mês, passam pelo menos três dias por ano em retiro e orientam um recém-chegado. Não recebem nenhum voto extra.',
    },
    zh: {
      term: '践行者',
      definition:
        '一个人谁自由选择48小时加入仪式。他们每天练习一个小时，每月有72小时的数字休息，每年至少有三天的静修时间，并指导新来者。他们没有额外的投票权。',
    },
    ar: {
      term: 'ممارس',
      definition:
        'الشخص الذي يختار بحرية حفل الانضمام الذي يستغرق 48 ساعة. وهم يتدربون لمدة ساعة في اليوم، ويأخذون استراحة رقمية لمدة 72 ساعة كل شهر، ويقضيون ثلاثة أيام على الأقل في السنة في معتكف، ويرشدون وافدا جديدا. لا يحصلون على أي صوت إضافي.',
    },
    hi: {
      term: 'अभ्यासी',
      definition:
        'वह व्यक्ति जो स्वतंत्र रूप से 48 घंटे की बैठक समारोह का चयन करता है। वे दिन में एक घंटे तक अभ्यास करते हैं, हर महीने 72 घंटे का डिजिटल ब्रेक लेते हैं, वर्ष में कम से कम तीन दिन रिट्रीट पर बिताते हैं और एक नए आये व्यक्ति को मार्गदर्शन करते हैं। उन्हें कोई अतिरिक्त वोट नहीं मिलता है।',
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
        'Structured procedure for conflict resolution through dialogue, empathy, and finding common ground. Facilitator is neutral.',
    },
    es: {
      term: 'Círculo de reconciliación',
      definition:
        'Procedimiento para resolver conflictos mediante el diálogo y la empatía. Una persona neutral guía la conversación para que las partes encuentren una solución en común.',
    },
    fr: {
      term: 'Cercle de réconciliation',
      definition:
        'Procédure structurée de résolution des conflits par le dialogue, l’empathie et la recherche d’un terrain d’entente. Le facilitateur est neutre.',
    },
    de: {
      term: 'Versöhnungskreis',
      definition:
        'Strukturiertes Verfahren zur Konfliktlösung durch Dialog, Empathie und das Finden gemeinsamer Grundlagen. Der Moderator ist neutral.',
    },
    pt: {
      term: 'Círculo de reconciliação',
      definition:
        'Procedimento estruturado para resolução de conflitos através do diálogo, empatia e encontrar um terreno comum. O facilitador é neutro.',
    },
    zh: { term: '和解圈', definition: '通过对话、同情和寻找共同点来解决冲突的结构化程序。调解人是中立的。' },
    ar: {
      term: 'حلقة المصالحة',
      definition: 'إجراء منظم لحل النزاعات من خلال الحوار والتعاطف وإيجاد أرضية مشتركة. الميسِّر محايد.',
    },
    hi: {
      term: 'सुलह मंडल',
      definition: 'संवाद, सहानुभूति और समानता के माध्यम से संघर्ष समाधान के लिए संरचनात्मक प्रक्रिया. पर्यवेक्षक तटस्थ है.',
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
        'Une réunion de lecture, de discussion et de planification. Les invités peuvent prendre la parole lors de réunions ouvertes. L’assemblée générale des membres titulaires approuve la charte. La participation à un rituel civique ouvert ne confère pas de droit de vote.',
    },
    de: {
      term: 'Versammlung der Vernunft',
      definition:
        'Eine Versammlung zum Lesen, Diskussionen und Planen. Gäste können in offenen Sitzungen sprechen. Die Mitgliederversammlung der Vollmitglieder genehmigt die Satzung. Die Teilnahme an einem offenen Bürgerritual berechtigt nicht zur Stimmabgabe.',
    },
    pt: {
      term: 'Assembleia da Razão',
      definition:
        'Uma reunião para leitura, discussão e planejamento. Os convidados podem falar em reuniões abertas. A assembleia geral de membros plenos aprova a carta. A participação em um ritual cívico aberto não confere voto.',
    },
    zh: {
      term: '理性集会',
      definition:
        '阅读、讨论和规划会议。客人可以在公开会议上发言。章程由正式会员大会批准。参加公开的公民仪式不会赋予投票权。',
    },
    ar: {
      term: 'مجلس العقل',
      definition:
        'اجتماع للقراءة والمناقشة والتخطيط. ويمكن للضيوف أن يتكلموا في الجلسات المفتوحة. وتعتمد الجمعية العامة للأعضاء الكاملي العضوية الميثاق. ولا يمنح حضور طقوس مدنية مفتوحة حق التصويت.',
    },
    hi: {
      term: 'विवेक सभा',
      definition:
        'पढ़ने, चर्चा और योजना के लिए एक बैठक. मेहमान खुले बैठकों में बोल सकते हैं. पूर्ण सदस्यों की सामान्य सभा चार्टर को मंजूरी देती है. खुले नागरिक अनुष्ठान में भाग लेने से कोई वोट नहीं मिलता.',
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
        'Principle: decisions are made at the lowest effective level. Higher levels intervene only when lower levels cannot cope.',
    },
    es: {
      term: 'Subsidiariedad',
      definition:
        'Las decisiones se toman en el nivel más cercano a las personas afectadas que pueda resolver el asunto. Los niveles superiores solo intervienen cuando hace falta.',
    },
    fr: {
      term: 'Subsidiarité',
      definition:
        'Principe : les décisions sont prises au niveau le plus bas possible. Les niveaux supérieurs n’interviennent que lorsque les niveaux inférieurs ne peuvent pas faire face.',
    },
    de: {
      term: 'Subsidiarität',
      definition:
        'Prinzip: Entscheidungen werden auf der niedrigsten effektiven Ebene getroffen. Höhere Ebenen greifen nur ein, wenn niedrigere Ebenen nicht ausreichen.',
    },
    pt: {
      term: 'Subsidiariedade',
      definition:
        'Princípio: as decisões são tomadas no nível mais baixo efetivo. Os níveis mais altos intervêm apenas quando os níveis mais baixos não conseguem lidar.',
    },
    zh: {
      term: '辅助性',
      definition: '原则：决策在最低有效级别作出。只有在较低层面无法应对时，较高层面才会介入。',
    },
    ar: {
      term: 'التبعية',
      definition:
        'المبدأ: تتخذ القرارات على أدنى مستوى فعال. ولا تتدخل المستويات العليا إلا عندما لا تستطيع المستويات الدنيا التعامل مع الأمر.',
    },
    hi: {
      term: 'सहायकता',
      definition:
        'सिद्धांत: निर्णय सबसे कम प्रभावी स्तर पर लिए जाते हैं. उच्च स्तर केवल तब हस्तक्षेप करते हैं जब निम्न स्तर से निपट नहीं सकते हैं।',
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
        'In the proposed Ethical State the Council can veto a bill that threatens human survival, breaks the prohibitions or does irreversible harm to future generations. Parliament can override the veto by a two-thirds vote with public reasons. The prohibitions remain binding.',
    },
    es: {
      term: 'Consejo del Futuro',
      definition:
        'En el modelo de Estado ético, el Consejo puede vetar proyectos de ley que amenacen la supervivencia humana, vulneren las prohibiciones o causen daños irreversibles a generaciones futuras. El parlamento puede levantar el veto con dos tercios de los votos y una justificación pública. Las prohibiciones siguen vigentes.',
    },
    fr: {
      term: 'Conseil de l’avenir',
      definition:
        'Dans l’État éthique proposé, le Conseil peut opposer son veto à un projet de loi qui menace la survie humaine, viole les interdictions ou fait un tort irréversible aux générations futures. Le Parlement peut annuler le veto par un vote des deux tiers pour des raisons publiques. Les interdictions restent contraignantes.',
    },
    de: {
      term: 'Zukunftsrat',
      definition:
        'Im vorgeschlagenen Ethischen Staat kann der Rat ein Veto gegen ein Gesetz einlegen, das das menschliche Überleben bedroht, die Verbote bricht oder zukünftigen Generationen irreparablen Schaden zufügt. Das Parlament kann das Veto mit einer Zweidrittelmehrheit aus öffentlichen Gründen überwinden. Die Verbote bleiben verbindlich.',
    },
    pt: {
      term: 'Conselho do Futuro',
      definition:
        'No Estado Ético proposto, o Conselho pode vetar um projeto de lei que ameace a sobrevivência humana, quebre as proibições ou cause danos irreversíveis às gerações futuras. O Parlamento pode anular o veto por uma maioria de dois terços com razões públicas. As proibições permanecem vinculativas.',
    },
    zh: {
      term: '未来委员会',
      definition:
        '在拟议的伦理国家中，委员会可以否决威胁人类生存、违反禁令或对后代造成不可逆转伤害的法案。议会可以以三分之二多数票推翻否决权，并公开说明理由。这些禁令仍然具有约束力。',
    },
    ar: {
      term: 'مجلس المستقبل',
      definition:
        'وفي الدولة الأخلاقية المقترحة، يمكن للمجلس أن يستخدم حق النقض ضد مشروع قانون يهدد بقاء الإنسان، أو ينتهك المحظورات، أو يلحق ضررا لا رجعة فيه بالأجيال المقبلة. ويمكن للبرلمان أن يلغي حق النقض بأغلبية الثلثين من الأصوات لأسباب عامة. وتظل إجراءات الحظر ملزمة.',
    },
    hi: {
      term: 'भविष्य परिषद',
      definition:
        'प्रस्तावित नैतिक राज्य में परिषद एक ऐसे विधेयक पर वीटो कर सकती है जो मानव अस्तित्व को खतरा पैदा करता है, प्रतिबंधों को तोड़ता है या भविष्य की पीढ़ियों को अपरिवर्तनीय नुकसान पहुंचाता है। संसद सार्वजनिक कारणों से दो तिहाई वोटों द्वारा वीटो को ओवरराइड कर सकती है। निषेध बाध्यकारी रहता है।',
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
        'Model of a state that has embedded the three prohibitions in its constitution, recognized the four principles as policy guideposts, and established an independent ethical branch.',
    },
    es: {
      term: 'Estado ético',
      definition:
        'Modelo de Estado que incorpora las tres prohibiciones a su constitución, orienta sus políticas según los cuatro principios y establece un poder ético independiente.',
    },
    fr: {
      term: 'État éthique',
      definition:
        'Modèle d’un État qui a intégré les trois interdictions dans sa constitution, reconnu les quatre principes comme des guides politiques et établi une branche éthique indépendante.',
    },
    de: {
      term: 'Ethischer Staat',
      definition:
        'Modell eines Staates, der die drei Verbote in seine Verfassung eingebettet hat, die vier Prinzipien als politische Leitlinien anerkannt hat und eine unabhängige ethische Abteilung eingerichtet hat.',
    },
    pt: {
      term: 'Estado ético',
      definition:
        'Modelo de um estado que incorporou as três proibições em sua constituição, reconheceu os quatro princípios como pontos de orientação da política e estabeleceu um ramo ético independente.',
    },
    zh: {
      term: '道德国家',
      definition: '一个将三禁纳入宪法、承认四原则为政策指导、并建立独立的伦理部门的国家模式。',
    },
    ar: {
      term: 'الدولة الأخلاقية',
      definition:
        'نموذج دولة أدرجت المحظورات الثلاثة في دستورها، واعترفت بالمبادئ الأربعة بوصفها نقاطا مرجعية للسياسات، وأنشأت فرعا مستقلا للأخلاقيات.',
    },
    hi: {
      term: 'एथिकल स्टेट',
      definition:
        'एक राज्य का मॉडल जिसने अपने संविधान में तीन प्रतिबंधों को शामिल किया है, नीति के मार्गदर्शक के रूप में चार सिद्धांतों को मान्यता दी है और एक स्वतंत्र नैतिक शाखा स्थापित की है।',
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
        'Daily practice (1 min): before touching a screen, ask yourself — conscious choice or escape from silence?',
    },
    es: {
      term: 'Escudo digital',
      definition:
        'Práctica diaria de un minuto. Antes de tocar una pantalla, pregúntate «¿Lo elijo conscientemente o estoy huyendo del silencio?».',
    },
    fr: {
      term: 'Bouclier numérique',
      definition:
        'Pratique quotidienne (1 min) : avant de toucher un écran, posez-vous la question suivante : choix conscient ou évasion du silence ?',
    },
    de: {
      term: 'Digital Shield',
      definition:
        'Tägliche Praxis (1 min): Bevor Sie einen Bildschirm berühren, fragen Sie sich – bewusste Wahl oder Flucht aus der Stille?',
    },
    pt: {
      term: 'Escudo digital',
      definition:
        'Prática diária (1 min): antes de tocar em uma tela, pergunte a si mesmo — escolha consciente ou fuga do silêncio?',
    },
    zh: { term: '數位盾', definition: '每日实践(1分钟 ) : 之前触摸屏幕，问问自己—有意识的选择或逃离沉默？' },
    ar: {
      term: 'الدرع الرقمي',
      definition: 'ممارسة يومية (دقيقة واحدة): قبل لمس شاشة، اسأل نفسك - هل هذا خيار واع أم هروب من الصمت؟',
    },
    hi: {
      term: 'डिजिटल ढाल',
      definition: 'दैनिक अभ्यास (1 मिनट): स्क्रीन को छूने से पहले, खुद से पूछें - सचेत विकल्प या मौन से बचने के लिए?',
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
        'Russian philosophical concept: unity in multiplicity, where the individual is free but their freedom flourishes in communion and shared service.',
    },
    es: {
      term: 'Sobornost',
      definition:
        'Concepto de la filosofía rusa que expresa la unidad en la diversidad. Cada persona es libre, y esa libertad crece en la relación con los demás y en el servicio compartido.',
    },
    fr: {
      term: 'Sobornost',
      definition:
        "Concept philosophique russe: l'unité dans la multiplicité, où l'individu est libre mais sa liberté s'épanouit dans la communion et le service partagé.",
    },
    de: {
      term: 'Sobornost',
      definition:
        'Russische philosophische Konzept: Einheit in Vielfalt, wo das Individuum frei ist, aber ihre Freiheit blüht in Gemeinschaft und gemeinsamen Dienst.',
    },
    pt: {
      term: 'Sobornost',
      definition:
        'Conceito filosófico russo: unidade na multiplicidade, onde o indivíduo é livre, mas sua liberdade floresce na comunhão e no serviço compartilhado.',
    },
    zh: {
      term: '索伯诺斯特',
      definition: '俄罗斯哲学概念：多元化中的统一，个人是自由的，但他们的自由在共融和共同服务中蓬勃发展。',
    },
    ar: {
      term: '1 - التضامن',
      definition:
        'المفهوم الفلسفي الروسي: الوحدة في التعددية، حيث يكون الفرد حرا ولكن حريته تزدهر في المشاركة والخدمة المشتركة.',
    },
    hi: {
      term: 'सोबोर्न',
      definition:
        'रूसी दार्शनिक अवधारणा: बहुलता में एकता, जहां व्यक्ति स्वतंत्र है लेकिन उनकी स्वतंत्रता संचार और साझा सेवा में फलती है।',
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
        'Plusieurs traditions en Afrique australe décrivent la personnalité à travers les relations avec les autres. Comment une communauté peut-elle préserver ces liens quand quelqu’un refuse de suivre la majorité ?',
    },
    de: {
      term: 'Ubuntu',
      definition:
        'Mehrere Traditionen im südlichen Afrika beschreiben die Persönlichkeit durch Beziehungen zu anderen. Wie kann eine Gemeinschaft diese Bindungen bewahren, wenn jemand sich weigert, der Mehrheit zu folgen?',
    },
    pt: {
      term: 'Ubuntu',
      definition:
        'Várias tradições na África Austral descrevem a pessoa através de relacionamentos com os outros.Como uma comunidade pode preservar esses laços quando alguém se recusa a seguir a maioria?',
    },
    zh: {
      term: 'Ubuntu',
      definition:
        '南部非洲的一些传统通过与他人的关系来描述人格。当有人拒绝跟随多数人时，社区如何保持这些纽带？',
    },
    ar: {
      term: 'Ubuntu',
      definition:
        'إن العديد من التقاليد في الجنوب الأفريقي تصف الشخصية من خلال العلاقات مع الآخرين. فكيف يمكن لمجتمع ما أن يحافظ على هذه الروابط عندما يرفض شخص ما اتباع الأغلبية؟',
    },
    hi: {
      term: 'Ubuntu',
      definition:
        'दक्षिण अफ्रीका में कई परंपराएं अन्य लोगों के साथ संबंधों के माध्यम से व्यक्तित्व को वर्णित करती हैं। एक समुदाय उन बंधनों को कैसे बनाए रख सकता है जब कोई बहुमत का पालन करने से इनकार करता है?',
    },
  },
  {
    ru: {
      term: 'Общее дело',
      definition:
        'Концепция Николая Фёдорова: добровольное объединение человечества для преодоления смерти, хаоса и раздора — не государственный проект, а общее дело.',
    },
    en: {
      term: 'Common Cause',
      definition:
        'Concept of Nikolai Fyodorov: voluntary unification of humanity to overcome death, chaos, and discord — not a state project, but a common cause.',
    },
    es: {
      term: 'Causa común',
      definition:
        'Propuesta de Nikolái Fiódorov de unir voluntariamente a la humanidad para superar la muerte, el caos y la discordia. La iniciativa corresponde a las personas, sin que el Estado la imponga.',
    },
    fr: {
      term: 'Une cause commune',
      definition:
        "Concept de Nikolai Fyodorov: l'unification volontaire de l'humanité pour vaincre la mort, le chaos et la discorde — pas un projet d'état, mais une cause commune.",
    },
    de: {
      term: 'Common Cause',
      definition:
        'Konzept von Nikolai Fjodorow: freiwillige Vereinigung der Menschheit, um Tod, Chaos und Zwietracht zu überwinden — kein staatliches Projekt, sondern eine gemeinsame Sache.',
    },
    pt: {
      term: 'Causa comum',
      definition:
        'Conceito de Nikolai Fyodorov: unificação voluntária da humanidade para superar a morte, o caos e a discórdia — não um projeto estatal, mas uma causa comum.',
    },
    zh: {
      term: '共同事业',
      definition:
        '概念的尼古拉·费奥多罗夫：自愿统一的人类克服死亡，混乱和不和—不是国家项目，而是一个共同的事业。',
    },
    ar: {
      term: 'منظمة القضية المشتركة',
      definition:
        'مفهوم نيكولاي فيودوروف: التوحيد الطوعي للبشرية للتغلب على الموت والفوضى والشقاق - ليس مشروعا للدولة، ولكن قضية مشتركة.',
    },
    hi: {
      term: 'आम कारण',
      definition:
        'निकोलाई फियोडोरोव की अवधारणा: मृत्यु, अराजकता और असंतोष से निपटने के लिए मानवता का स्वैच्छिक एकीकरण - एक राज्य परियोजना नहीं, बल्कि एक आम कारण है।',
    },
  },
];
