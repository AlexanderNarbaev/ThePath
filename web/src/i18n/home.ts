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
      ['Утро', 'Что я хочу сделать сегодня?', 'Выберите один поступок и привяжите его к тому, что уже есть в расписании. «По дороге с работы позвоню дедушке».'],
      ['Перед экраном', 'Зачем я открываю телефон?', 'Назовите задачу и момент, когда она будет закончена. Если взяли телефон по привычке, отложите его на пять минут.'],
      ['Вечер', 'Что изменилось благодаря моему выбору?', 'Вспомните один разговор. Когда вы слушали внимательно, а когда отвлеклись? Решите, что попробуете завтра.'],
    ],
    play: 'Начать минуту', pause: 'Пауза', resume: 'Продолжить', reset: 'Сбросить',
    sound: 'Звук в конце', noSound: 'Не удалось воспроизвести сигнал.',
    finished: 'Минута прошла. Если закончили, отметьте упражнение в списке.',
    temporary: 'Ответы не сохраняются после перезагрузки.',
    privacy: 'Отметки хранятся в этом браузере.',
    question: 'Что вы хотите решить?',
    choices: [
      ['5-conflicts', 'Как вернуться к разговору после ссоры?', 'Разберитесь, согласны ли оба на встречу, и договоритесь, как исправить ущерб.'],
      ['6-technology', 'Кто отвечает за ошибку алгоритма?', 'Проверьте, кто может объяснить решение и как добиться пересмотра.'],
      ['8-politics', 'Кто проверяет тех, кто принимает решения?', 'Разберите, как оспорить решение совета и что делать при расколе.'],
      ['community-guide', 'Как провести первую встречу?', 'Возьмите план на два часа и выберите одно общее дело.'],
    ],
    all: 'Все модули и маршруты', appendix: 'Приложение',
  },
  en: {
    illustration: 'A walker overlooks a lakeside village. The path echoes the spiral around the sun.',
    intro: 'Spiral of Consciousness',
    start: 'Try a one-minute exercise', read: 'Read the Manifesto',
    practice: 'Three minutes a day',
    guide: 'Choose a moment that suits you. Each exercise takes one minute. The timer is optional.',
    moments: [
      ['Morning', 'What would I like to do today?', 'Pick one action and give it a place in your routine. “On my way home from work I’ll call Grandpa.”'],
      ['Before a screen', 'Why am I reaching for my phone?', 'Name the task and decide when you’ll be done. If you reached for the phone out of habit, put it aside for five minutes.'],
      ['Evening', 'What difference did my choice make?', 'Think back to one conversation. When were you listening closely? When did your attention wander? Decide what you’ll try tomorrow.'],
    ],
    play: 'Start a minute', pause: 'Pause', resume: 'Resume', reset: 'Reset',
    sound: 'Chime at the end', noSound: 'The chime couldn’t play.',
    finished: 'Time is up. If you’re done, check off the exercise below.',
    temporary: 'Answers clear when you reload the page.',
    privacy: 'Your check marks stay in this browser.',
    question: 'What are you trying to work out?',
    choices: [
      ['5-conflicts', 'How do we talk again after an argument?', 'Find out if both people want to meet and agree on how to repair the harm.'],
      ['6-technology', 'Who answers for an algorithm’s mistake?', 'Check who can explain a decision and how to request a review.'],
      ['8-politics', 'Who holds decision-makers to account?', 'See how to challenge a council decision and what to do when a group splits.'],
      ['community-guide', 'How do we hold a first meeting?', 'Use a two-hour agenda to choose one thing to do together.'],
    ],
    all: 'All modules and reading paths', appendix: 'Companion guide',
  },
  es: {
    illustration: 'Una persona contempla un pueblo junto al lago. El sendero repite la curva de la espiral alrededor del sol.',
    intro: 'La Espiral de la Conciencia',
    start: 'Prueba un ejercicio de un minuto', read: 'Lee el Manifiesto',
    practice: 'Tres minutos al día',
    guide: 'Elige el momento que te convenga. Dedica un minuto a cada ejercicio. Puedes hacerlo sin temporizador.',
    moments: [
      ['Por la mañana', '¿Qué me gustaría hacer hoy?', 'Elige una acción y busca un hueco en tu rutina. «Al salir del trabajo llamaré a mi abuelo».'],
      ['Ante la pantalla', '¿Para qué necesito el teléfono?', 'Di qué vas a hacer y cuándo habrás terminado. Si tomaste el teléfono por costumbre, déjalo a un lado cinco minutos.'],
      ['Por la noche', '¿Qué cambió gracias a mi decisión?', 'Recuerda una conversación. ¿Cuándo escuchaste con atención y en qué momento te distrajiste? Decide qué probarás mañana.'],
    ],
    play: 'Iniciar un minuto', pause: 'Pausa', resume: 'Continuar', reset: 'Reiniciar',
    sound: 'Sonido al terminar', noSound: 'No se pudo reproducir el sonido.',
    finished: 'Pasó un minuto. Si terminaste, marca el ejercicio en la lista.',
    temporary: 'Las respuestas se borran al recargar la página.',
    privacy: 'Las marcas se guardan en este navegador.',
    question: '¿Qué te gustaría resolver?',
    choices: [
      ['5-conflicts', '¿Cómo hablar después de una discusión?', 'Averigua si las dos personas quieren reunirse y busca un acuerdo para reparar el daño.'],
      ['6-technology', '¿Quién responde por un error del algoritmo?', 'Comprueba quién puede explicar una decisión y cómo pedir que se revise.'],
      ['8-politics', '¿Quién pide cuentas a quienes deciden?', 'Cómo cuestionar la decisión de un consejo y qué hacer si el grupo se divide.'],
      ['community-guide', '¿Cómo organizar la primera reunión?', 'Usa el plan de dos horas para elegir una tarea en común.'],
    ],
    all: 'Todos los módulos y rutas', appendix: 'Guía complementaria',
  },
};
