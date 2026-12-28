import { BASE_PATH, LOCALES, type Lang } from '@/constants';

export function getLangPaths() {
  return LOCALES.map((lang) => ({ params: { lang } }));
}

// Меняем только сегмент языка. У общей 404 нет перевода по тому же адресу.
export function localizedPath(pathname: string, lang: Lang): string {
  const path = pathname.startsWith(`${BASE_PATH}/`) ? pathname.slice(BASE_PATH.length) : pathname;
  const locale = LOCALES.find((code) => path === `/${code}` || path.startsWith(`/${code}/`));
  const suffix = locale ? path.slice(locale.length + 1) : '';
  return `${BASE_PATH}/${lang}${suffix || '/'}`;
}
