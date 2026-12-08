'use client';

import { UiSectionTitle } from '@/components/UiSectionTitle';
import { useLang } from '@/lib/i18n';
import { serviceProfileGet } from '../profile/services';
import { serviceAboutIntroGet } from './services';
import {
  UiAboutFacts,
  UiAboutNow,
  UiAboutPhoto,
  UiAboutPrinciples,
  UiAboutRichText,
  UiAboutStats,
  UiAboutTimeline,
} from './ui';

const intro = serviceAboutIntroGet();
const profile = serviceProfileGet();

export function UiAboutPage() {
  const { t, lang } = useLang();

  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-titulo" className="section-grid py-14 sm:py-20 xl:py-28">
      <UiSectionTitle id="sobre-mi-titulo" index="04" title={t.sections['sobre-mi']} />

      <div className="flex flex-col gap-16 sm:gap-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 2xl:gap-24">
          <div className="min-w-0">
            <blockquote className="reveal">
              <p className="max-w-[22ch] font-display text-4xl italic leading-[1.1] text-white sm:text-5xl 2xl:text-6xl">
                <span aria-hidden="true" className="text-(--brand)">“</span>
                {intro.quote[lang]}
                <span aria-hidden="true" className="text-(--brand)">”</span>
              </p>
            </blockquote>
            <div className="mt-8 grid max-w-[65ch] gap-4 text-lg leading-relaxed text-(--text-muted) 2xl:max-w-none 2xl:grid-cols-2 2xl:gap-10">
              {intro.paragraphs[lang].map((p) => (
                <p key={p} className="reveal">
                  <UiAboutRichText text={p} />
                </p>
              ))}
            </div>
            <UiAboutFacts />
          </div>
          <UiAboutPhoto name={profile.name} className="order-first lg:order-last" />
        </div>

        <UiAboutStats />

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <UiAboutTimeline />
          <UiAboutNow />
        </div>

        <UiAboutPrinciples />

      </div>
    </section>
  );
}
