import { useState, useEffect } from 'preact/hooks';
import { paths } from '../../i18n/paths';
import { modules } from '../../i18n/modules';
import { t, type Lang } from '../../i18n/ui';
import { BASE_PATH } from '../../constants';

interface Props { lang: Lang; }

export default function PathTracker({ lang }: Props) {
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [activePath, setActivePath] = useState<string>('quickstart');

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('spiral-progress') || '{}');
    setProgress(data);
  }, []);

  const currentPath = paths.find((p) => p.id === activePath);
  if (!currentPath) return null;

  const allModules = [...currentPath.modules, ...(currentPath.optional || []), ...(currentPath.recommended || [])];

  return (
    <div class="path-tracker">
      <div class="path-selector">
        {paths.map((p) => (
          <button
            class={`path-tab ${activePath === p.id ? 'active' : ''}`}
            aria-pressed={activePath === p.id}
            onClick={() => setActivePath(p.id)}
          >
            {p.name[lang]}
          </button>
        ))}
      </div>
      <div class="path-modules">
        <h4>{currentPath.name[lang]} · {currentPath.time[lang]}</h4>
        {currentPath.id === 'quickstart' && (
          <a href={`${BASE_PATH}/${lang}/manifesto/`} class="path-module">
            <span class="pm-num" aria-hidden="true">§</span>
            <span class="pm-title">{t('nav.manifesto', lang)}
              <small style="display:block;color:var(--color-text-secondary)">{t('paths.manifesto_note', lang)}</small>
            </span>
          </a>
        )}
        {allModules.map((num) => {
          const mod = modules.find((m) => m.number === num);
          const pct = progress[`progress-${lang}-${num}`] ?? 0;
          const done = pct >= 80;
          if (!mod) return null;
          return (
            <a href={`${BASE_PATH}/${lang}/modules/${mod.slug}/`} class={`path-module ${done ? 'done' : ''}`}>
              <span class="pm-num">{mod.number}</span>
              <span class="pm-title">{mod.title[lang]}</span>
              <span class="pm-progress">
                <span class="pm-bar" style={`width:${pct}%`} />
              </span>
              <span class="pm-pct">{pct}%</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
