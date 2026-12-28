import { createPortal } from 'preact/compat';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { modules } from '@/i18n/modules';
import { t, type Lang } from '@/i18n/ui';
import { BASE_PATH } from '@/constants';

interface Props { lang: Lang; }
interface Result { slug: string; num: number | null; title: string; snippet?: string; }
interface IndexEntry { slug: string; number: number | null; title: string; text: string; }

// В испанском ищем «ética» и по «etica». Ñ и N остаются разными буквами.
function normalize(text: string, lang: Lang): string {
  const lower = text.toLocaleLowerCase(lang);
  if (['fr', 'de', 'pt'].includes(lang)) return lower.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (lang === 'ar') return lower.replace(/[\u0640\u064b-\u065f]/g, '');
  return lang === 'es' ? lower.normalize('NFD').replace(/[\u0301\u0308]/g, '').normalize('NFC') : lower;
}

function makeSnippet(text: string, pos: number, length: number): string {
  const start = Math.max(0, pos - 60);
  const end = Math.min(text.length, pos + length + 60);
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

export default function SearchModal({ lang }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState<IndexEntry[] | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (document.documentElement.lang !== lang) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lang]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    return () => triggerRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open || index !== null) return;
    const controller = new AbortController();
    fetch(`${BASE_PATH}/search-index-${lang}.json`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : []))
      .then((data: IndexEntry[]) => setIndex(data))
      .catch(() => { if (!controller.signal.aborted) setIndex([]); });
    return () => controller.abort();
  }, [open, index, lang]);

  const entries = useMemo(() => (index ?? []).map((entry) => ({
    ...entry, searchable: normalize(entry.text, lang),
  })), [index, lang]);

  // Пересчитываем и тогда, когда пользователь уже ввёл запрос, а индекс только загрузился.
  const results = useMemo(() => {
    const q = normalize(query.trim(), lang);
    if (!q) return [];
    const hits: Result[] = modules
      .filter((m) => normalize(m.title[lang], lang).includes(q) || normalize(m.subtitle[lang], lang).includes(q))
      .map((m) => ({ slug: m.slug, num: m.number, title: m.title[lang] }));
    const seen = new Set(hits.map((r) => r.slug));
    for (const entry of entries) {
      if (seen.has(entry.slug)) continue;
      const pos = entry.searchable.indexOf(q);
      if (pos < 0) continue;
      hits.push({
        slug: entry.slug, num: entry.number, title: entry.title,
        snippet: makeSnippet(entry.text, pos, q.length),
      });
    }
    return hits.slice(0, 10);
  }, [entries, query, lang]);

  return (
    <>
      <button ref={triggerRef} class="search-trigger" onClick={() => setOpen(true)}
        title={t('nav.search', lang)} aria-label={t('search.title', lang)} aria-haspopup="dialog">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <span class="search-shortcut">{t('nav.search_shortcut', lang)}</span>
      </button>
      {open && createPortal(
        <div class="search-overlay" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div class="search-modal" role="dialog" aria-modal="true" aria-label={t('search.title', lang)}>
            <div style="display:flex">
              <input ref={inputRef} type="search" aria-label={t('search.title', lang)}
                placeholder={t('search.placeholder', lang)} value={query} class="search-input"
                onInput={(e) => setQuery(e.currentTarget.value)} />
              <button style="padding-inline:1rem;cursor:pointer" onClick={() => setOpen(false)}
                aria-label={t('search.close', lang)}>×</button>
            </div>
            <div class="search-results" aria-live="polite">
              {results.length === 0 && query.trim() && (
                <p class="search-empty">{t(index === null ? 'search.loading' : 'search.empty', lang)}</p>
              )}
              {results.map((r) => (
                <a key={r.slug} href={`${BASE_PATH}/${lang}/${r.num === null ? '' : 'modules/'}${r.slug}/`} class="search-result" onClick={() => setOpen(false)}>
                  <span class="search-result-num">{r.num !== null && r.num < 15 ? r.num : '§'}</span>
                  <span class="search-result-body">
                    <span>{r.title}</span>
                    {r.snippet && <span class="search-snippet">{r.snippet}</span>}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
