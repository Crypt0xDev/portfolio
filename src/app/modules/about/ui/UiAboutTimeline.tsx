'use client';

import { ArrowUpRight } from 'lucide-react';
import { UiExternalLink } from '@/components/UiExternalLink';
import { useLang } from '@/lib/i18n';
import { serviceAboutTimelineList } from '../services';

const timeline = serviceAboutTimelineList();

export function UiAboutTimeline() {
  const { t, lang } = useLang();

  return (
    <div className="reveal">
      <h3 className="font-mono text-xs uppercase tracking-wider text-(--brand)">{t.about.journeyTitle}</h3>
      <ol className="mt-6 border-l border-white/10">
        {timeline.map((item) => (
          <li key={item.tag} className="relative pb-8 pl-7 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-(--brand) ring-4 ring-(--bg)"
            />
            <p className="font-mono text-xs text-(--text-muted)">{item.tag}</p>
            <h4 className="mt-1 text-lg font-semibold text-white">{item.title[lang]}</h4>
            <p className="mt-1.5 max-w-[60ch] leading-relaxed text-(--text-muted)">{item.text[lang]}</p>
            {item.link && (
              <UiExternalLink
                href={item.link.href}
                className="group mt-2 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-white"
              >
                <span className="link-underline">{item.link.label[lang]}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </UiExternalLink>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
