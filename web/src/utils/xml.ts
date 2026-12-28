// Экранируем текстовые узлы, включая названия модулей со знаком &.
export function escapeXml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}
