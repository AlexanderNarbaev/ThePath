import { useState, useEffect } from 'preact/hooks';
import { GOATCOUNTER_ORIGIN } from '@/constants';
import { t, type Lang } from '../../i18n/ui';

interface Props { lang: Lang; }

export default function VisitorCounter({ lang }: Props) {
  const [count, setCount] = useState<string | null>(null);

  useEffect(() => {
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) return;
    const url = new URL(canonical.href);
    if (url.origin !== location.origin || navigator.doNotTrack === '1' ||
        ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return;
    const controller = new AbortController();
    fetch(`${GOATCOUNTER_ORIGIN}/counter/${encodeURIComponent(url.pathname)}.json`, {
      signal: controller.signal,
      referrerPolicy: 'no-referrer',
    })
      .then(async response => {
        if (response.ok) return response.json();
        // Для страницы без посещений GoatCounter возвращает 404 с явным нулём в JSON.
        // Ошибки сети, доступа и HTML-заглушки не считаем нулевой статистикой.
        if (response.status !== 404 || !response.headers.get('content-type')?.includes('application/json')) return null;
        const empty = await response.json();
        return empty?.count === '0' || empty?.count === 0 ? empty : null;
      })
      .then(data => {
        // GoatCounter возвращает строку со своим разделителем разрядов.
        const value = String(data?.count ?? '').replace(/[.,’'\s]/g, '');
        if (/^\d+$/.test(value)) setCount(Number(value).toLocaleString(lang));
      })
      .catch(() => {}); // Недоступная статистика не должна выглядеть нулевой.
    return () => controller.abort();
  }, [lang]);

  // client:visible наблюдает дочерний элемент. Пустой SSR-остров никогда не активируется.
  if (count === null) return <span aria-hidden="true" style="display:block;height:1px" />;

  return (
    <span class="visitor-counter" title={t('counter.visitors', lang)}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline;vertical-align:middle;margin-right:4px;">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
      {t('counter.visitors', lang)} · {count}
    </span>
  );
}
