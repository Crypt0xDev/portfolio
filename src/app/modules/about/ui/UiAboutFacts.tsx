'use client';

import { Briefcase, GraduationCap, Mail, MapPin } from 'lucide-react';
import type { ReactNode } from 'react';
import { UiCvLink } from '@/components/UiCvLink';
import { buttonVariants } from '@/components/ui/button';
import { useLang } from '@/lib/i18n';
import { serviceProfileGet } from '../../profile/services';

const profile = serviceProfileGet();

function Fact({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-(--brand) [&_svg]:size-4"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="font-mono text-[11px] uppercase tracking-wider text-(--text-muted)">{label}</dt>
        <dd className="mt-0.5 font-medium text-white wrap-anywhere">{children}</dd>
      </div>
    </div>
  );
}

export function UiAboutFacts() {
  const { t } = useLang();

  return (
    <div className="reveal mt-10">
      <h3 className="sr-only">{t.about.facts}</h3>
      <dl className="grid gap-5 rounded-2xl border border-white/10 bg-white/3 p-5 sm:grid-cols-2 sm:p-6">
        <Fact icon={<Briefcase />} label={t.about.factTitle}>
          {t.about.factTitleValue}
        </Fact>
        <Fact icon={<GraduationCap />} label={t.about.factUniversity}>
          UNSM
        </Fact>
        <Fact icon={<MapPin />} label={t.about.factLocation}>
          {t.location}
        </Fact>
        {profile.email && (
          <Fact icon={<Mail />} label={t.about.factEmail}>
            <a href={`mailto:${profile.email}`} className="link-underline">
              {profile.email}
            </a>
          </Fact>
        )}
      </dl>
      {profile.cv && (
        <UiCvLink href={profile.cv} className={`${buttonVariants({ size: 'pill' })} mt-5`} />
      )}
    </div>
  );
}
