'use client';

import { UiSectionTitle } from '@/components/UiSectionTitle';
import { UiTechMarquee } from '@/components/UiTechMarquee';
import { useLang } from '@/lib/i18n';
import { serviceSkillGroupList, serviceSkillLogoList } from './services';
import { UiSkillCard } from './ui';

const groups = serviceSkillGroupList();
const logos = serviceSkillLogoList();

export function UiSkillPage() {
  const { t, lang } = useLang();

  return (
    <section id="habilidades" aria-labelledby="habilidades-titulo" className="section-grid py-14 sm:py-20 xl:py-28">
      <UiSectionTitle id="habilidades-titulo" index="02" title={t.nav.habilidades} />

      <div className="reveal relative overflow-hidden rounded-[2rem] border border-white/10 bg-linear-to-br from-(--brand)/15 via-(--brand)/4 to-(--brand-2)/12 p-5 sm:p-10 xl:p-12">
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-24 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand-2)_25%,transparent),transparent)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]"
        />

        <div className="relative">
          <p className="max-w-[60ch] text-lg leading-relaxed text-(--text-muted)">{t.skills.intro}</p>
          <div className="mt-6">
            <UiTechMarquee items={logos} decorative />
          </div>

          <div className="mt-10 grid gap-8">
            {groups.map((g) => (
              <div
                key={g.area.es}
                className="grid gap-4 border-t border-white/10 pt-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-8"
              >
                <div>
                  <h3 className="font-semibold text-white">{g.area[lang]}</h3>
                  <p className="mt-0.5 font-mono text-xs text-(--text-muted)">{t.skills.count(g.items.length)}</p>
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5" aria-label={g.area[lang]}>
                  {g.items.map((item) => (
                    <UiSkillCard key={item.name} skill={item} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
