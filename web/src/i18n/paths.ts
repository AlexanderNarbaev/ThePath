import type { Lang } from '@/constants';

export interface StudyPath {
  id: string;
  name: Record<Lang, string>;
  time: Record<Lang, string>;
  audience: Record<Lang, string>;
  modules: number[];
  optional?: number[];
  recommended?: number[];
  description: Record<Lang, string>;
}

export const paths: StudyPath[] = [
  {
    id: 'quickstart',
    name: { ru: 'Быстрый старт', en: 'Quick Start', es: 'Inicio rápido' },
    time: { ru: '~2 часа', en: '~2 hours', es: 'Unas 2 horas' },
    audience: { ru: 'Все', en: 'Everyone', es: 'Para todos' },
    modules: [0, 3, 5],
    description: { ru: 'Познакомьтесь с ядром и основными практиками', en: 'Get to know the core and basic practices', es: 'Conoce los principios básicos de la Espiral y prueba las primeras prácticas.' },
  },
  {
    id: 'mentor',
    name: { ru: 'Наставник', en: 'Mentor', es: 'Mentoría' },
    time: { ru: '15–20 часов', en: '15–20 hours', es: 'De 15 a 20 horas' },
    audience: { ru: 'Наставники', en: 'Mentors', es: 'Mentores' },
    modules: [0, 2, 3, 4, 5, 9, 10],
    optional: [1, 8],
    description: { ru: 'Глубокое понимание системы и навыки фасилитации', en: 'Deep understanding of the system and facilitation skills', es: 'Profundiza en los principios de la Espiral y aprende a guiar conversaciones en grupo.' },
  },
  {
    id: 'coordinator',
    name: { ru: 'Координатор общин', en: 'Community Coordinator', es: 'Coordinación comunitaria' },
    time: { ru: '25–30 часов', en: '25–30 hours', es: 'De 25 a 30 horas' },
    audience: { ru: 'Координаторы', en: 'Coordinators', es: 'Coordinadores' },
    modules: [0, 2, 3, 4, 5, 7, 8, 9, 10],
    description: { ru: 'Управление общиной, экономикой и внешними связями', en: 'Community management, economy, and external relations', es: 'Aprende a organizar una comunidad, gestionar sus recursos y relacionarte con otras organizaciones.' },
  },
  {
    id: 'statesman',
    name: { ru: 'Государственный деятель', en: 'Statesman', es: 'Servicio público' },
    time: { ru: '30–40 часов', en: '30–40 hours', es: 'De 30 a 40 horas' },
    audience: { ru: 'Политики, военные, судьи, дипломаты', en: 'Politicians, Military, Judges, Diplomats', es: 'Políticos, militares, jueces y diplomáticos' },
    modules: [0, 2, 5, 6, 8, 13],
    recommended: [7, 10, 11],
    description: { ru: 'Применение принципов Спирали в государственной службе', en: 'Applying Spiral principles in public service', es: 'Aplica los principios de la Espiral a las decisiones que tomas en el servicio público.' },
  },
  {
    id: 'deep',
    name: { ru: 'Глубокое изучение', en: 'Deep Study', es: 'Estudio en profundidad' },
    time: { ru: 'Свободный', en: 'Self-paced', es: 'A tu ritmo' },
    audience: { ru: 'Исследователи, энтузиасты', en: 'Researchers, Enthusiasts', es: 'Investigadores y personas interesadas' },
    modules: [1, 6, 11, 12],
    description: { ru: 'Понимание философских оснований и глобального синтеза', en: 'Understanding philosophical foundations and global synthesis', es: 'Estudia las bases filosóficas de la Espiral y las tradiciones que reúne la síntesis global.' },
  },
];
