'use client';

import { useLang } from '@/lib/i18n';
import { serviceAboutStatList } from '../services';

const stats = serviceAboutStatList();

export function UiAboutStats() {
  const { t, lang } = useLang();

  return (
    <div className="reveal">
      <h3 className="sr-only">{t.about.statsTitle}</h3>
      <dl className="grid grid-cols-3 divide-x divide-white/10 border-y border-white/10">
        {stats.map((s) => (
          <div key={s.label.es} className="flex flex-col-reverse gap-1 px-3 py-6 first:pl-0 sm:px-6 xl:px-10">
            <dt className="text-xs leading-snug text-(--text-muted) sm:text-sm">{s.label[lang]}</dt>
            <dd className="bg-linear-to-br from-(--brand) to-(--brand-2) bg-clip-text pr-1 font-display text-5xl italic leading-none text-transparent sm:text-6xl xl:text-7xl">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
