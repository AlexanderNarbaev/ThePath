export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');
export const SITE_URL = 'https://alexandernarbaev.github.io';
// GoatCounter не различает регистр в путях /thepath/ и /ThePath/.
export const GOATCOUNTER_ORIGIN = BASE_PATH === '/thepath'
  ? 'https://thepath-gitverse.goatcounter.com'
  : 'https://alex-narbaev.goatcounter.com';
export const LOCALES = ['ru', 'en', 'es', 'fr', 'de', 'pt', 'zh', 'ar', 'hi'] as const;
export type Lang = (typeof LOCALES)[number];
