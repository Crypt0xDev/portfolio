'use client';

import { useLang } from '@/lib/i18n';
import { serviceAboutPrincipleList } from '../services';

const principles = serviceAboutPrincipleList();

export function UiAboutPrinciples() {
  const { t, lang } = useLang();

  return (
    <div className="reveal">
      <h3 className="font-mono text-xs uppercase tracking-wider text-(--brand)">{t.about.principlesTitle}</h3>
      <ol className="mt-6 grid gap-4 md:grid-cols-3">
        {principles.map((p, i) => (
          <li
            key={p.title.es}
            className="group rounded-2xl border border-white/10 bg-white/2 p-6 transition-colors duration-300 hover:border-white/25 hover:bg-white/4"
          >
            <span
              aria-hidden="true"
              className="block bg-linear-to-br from-(--brand) to-(--brand-2) bg-clip-text pr-1 font-display text-4xl italic leading-none text-transparent"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <h4 className="mt-4 text-lg font-semibold text-white">{p.title[lang]}</h4>
            <p className="mt-2 leading-relaxed text-(--text-muted)">{p.text[lang]}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
