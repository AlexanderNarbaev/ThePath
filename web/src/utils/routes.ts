import { modules } from '@/i18n/modules';
import { paths } from '@/i18n/paths';

// Публичные пути внутри языка. Этим же списком ограничены переходы со страницы 404.
export const routes = [
  '', 'start/', 'project/', 'treatise/', 'map/', 'manifesto/', 'glossary/', 'questions/', 'community/', 'contact/', 'simulator/',
  ...modules.map((mod) => `modules/${mod.slug}/`),
  ...paths.map((path) => `paths/${path.id}/`),
];
