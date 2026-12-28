export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');
export const SITE_URL = 'https://alexandernarbaev.github.io';
export const LOCALES = ['ru', 'en', 'es'] as const;
export type Lang = (typeof LOCALES)[number];
