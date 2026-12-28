import { useState, useEffect } from 'preact/hooks';
import { t, type Lang } from '../../i18n/ui';

interface Props { lang: Lang; }

type DayData = Record<string, boolean>;
type Store = Record<string, DayData>;

const isDayComplete = (d?: DayData) => !!(d && d.morning && d.shield && d.evening);

const dayKey = (date: Date) =>
  [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');

function calcStreak(data: Store): number {
  const day = new Date();
  if (!isDayComplete(data[dayKey(day)])) day.setDate(day.getDate() - 1);
  let streak = 0;
  while (isDayComplete(data[dayKey(day)])) {
    streak++;
    day.setDate(day.getDate() - 1);
  }
  return streak;
}

function readDays(fallback: Store): Store {
  try {
    const raw = localStorage.getItem('spiral-daily');
    const days = raw && JSON.parse(raw);
    if (days && typeof days === 'object' && !Array.isArray(days)) return days;
  } catch {
    // В приватном режиме отметки могут остаться только в памяти вкладки.
  }
  return fallback;
}

export default function DailyChecklist({ lang }: Props) {
  const [today, setToday] = useState('');
  const [days, setDays] = useState<Store>({});
  const items = days[today] ?? {};
  const streak = calcStreak(days);

  useEffect(() => {
    const refresh = () => {
      setToday(dayKey(new Date()));
      setDays(previous => readDays(previous));
    };
    refresh();
    const interval = window.setInterval(() => setToday(dayKey(new Date())), 30000);
    window.addEventListener('storage', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('storage', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  function toggle(key: string) {
    const date = dayKey(new Date());
    const data = readDays(days);
    const next = { ...data, [date]: { ...data[date], [key]: !data[date]?.[key] } };
    setToday(date);
    setDays(next);
    try {
      localStorage.setItem('spiral-daily', JSON.stringify(next));
    } catch {
      // Браузер запретил запись. Состояние текущей страницы уже обновлено.
    }
  }

  const done = isDayComplete(items);
  const count = [items.morning, items.shield, items.evening].filter(Boolean).length;

  return (
    <div class={`daily-checklist ${done ? 'done' : ''}`}>
      <div class="dc-header">
        <span class="dc-title">{today && new Date(today).toLocaleDateString(lang, { timeZone: 'UTC' })}</span>
        <span class="dc-meta">
          {streak > 0 && (
            <span class="dc-streak" title={t('daily.streak', lang)}>🔥 {streak}</span>
          )}
          <span class="dc-count">{count}/3</span>
        </span>
      </div>
      <label class={`dc-item ${items.morning ? 'checked' : ''}`}>
        <input type="checkbox" checked={items.morning || false} onChange={() => toggle('morning')} />
        <span>{t('daily.morning', lang)}</span>
      </label>
      <label class={`dc-item ${items.shield ? 'checked' : ''}`}>
        <input type="checkbox" checked={items.shield || false} onChange={() => toggle('shield')} />
        <span>{t('daily.shield', lang)}</span>
      </label>
      <label class={`dc-item ${items.evening ? 'checked' : ''}`}>
        <input type="checkbox" checked={items.evening || false} onChange={() => toggle('evening')} />
        <span>{t('daily.evening', lang)}</span>
      </label>
      {done && <div class="dc-done">{t('daily.allDone', lang)}</div>}
    </div>
  );
}
