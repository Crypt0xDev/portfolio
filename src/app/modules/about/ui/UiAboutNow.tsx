'use client';

import { ArrowUpRight } from 'lucide-react';
import { UiExternalLink } from '@/components/UiExternalLink';
import { useLang } from '@/lib/i18n';
import { serviceAboutIntroGet, serviceAboutSecurityProfileList } from '../services';

const intro = serviceAboutIntroGet();
const profiles = serviceAboutSecurityProfileList();

export function UiAboutNow() {
  const { t, lang } = useLang();

  return (
    <div className="reveal flex flex-col gap-6">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-(--surface) p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand-2)_30%,transparent),transparent)] blur-xl"
        />
        <h3 className="relative flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-(--brand)">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          {t.about.nowTitle}
        </h3>
        <ul className="relative mt-5 space-y-3">
          {intro.now[lang].map((line) => (
            <li key={line} className="text-lg leading-snug text-white sm:text-xl">
              {line}
            </li>
          ))}
        </ul>
      </div>

      {profiles.length > 0 && (
        <div>
          <h3 className="font-mono text-xs uppercase tracking-wider text-(--brand)">{t.about.securityTitle}</h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {profiles.map((p) => (
              <li key={p.platform}>
                <UiExternalLink
                  href={p.href}
                  className="group flex h-full flex-col rounded-xl border border-white/10 p-4 transition-colors hover:border-white/30"
                >
                  <span className="flex items-center justify-between font-semibold text-white">
                    {p.platform} <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                  <span className="mt-1 text-sm text-(--text-muted)">{p.detail[lang]}</span>
                </UiExternalLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
