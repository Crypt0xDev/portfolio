'use client';

import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { UiGitHubIcon } from '@/components/UiBrandIcons';
import { UiExternalLink } from '@/components/UiExternalLink';
import { UiLogo } from '@/components/UiLogo';
import { UiSocialLinks } from '@/components/UiSocialLinks';
import { SECTION_IDS } from '@/config/constants';
import { useLang } from '@/lib/i18n';
import { serviceProfileGet } from '../../profile/services';

const linkClass =
  'group inline-flex min-h-10 items-center gap-2 text-sm text-(--text-muted) transition-colors hover:text-white';
const headingClass = 'font-mono text-xs uppercase tracking-wider text-(--brand)';

export function UiContactFooter() {
  const { t, lang } = useLang();
  const profile = serviceProfileGet();

  return (
    <footer className="mx-auto mt-24 w-full max-w-[112rem] px-5 pb-8 sm:px-8 lg:px-12 2xl:px-20">
      <div className="grid gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3">
            <UiLogo className="size-10" />
            <div>
              <p className="font-semibold text-white">{profile.name}</p>
              <p className="text-sm text-(--text-muted)">{profile.role[lang]}</p>
            </div>
          </div>
          <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-(--text-muted)">{t.footerAbout}</p>
        </div>

        <nav aria-label={t.footerQuick}>
          <h2 className={headingClass}>{t.footerQuick}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 sm:grid-cols-1">
            {SECTION_IDS.filter((id) => id !== 'inicio').map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  <span className="link-underline">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{t.footerContact}</h2>
          <ul className="mt-4 grid gap-1">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className={linkClass}>
                  <Mail className="size-4" aria-hidden="true" />
                  <span className="link-underline wrap-anywhere">{profile.email}</span>
                </a>
              </li>
            )}
            <li>
              <UiExternalLink href={profile.links.github} className={linkClass}>
                <UiGitHubIcon className="size-4" />
                <span className="link-underline">github.com/{profile.links.github.split('/').pop()}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </UiExternalLink>
            </li>
            <li className="inline-flex min-h-10 items-center gap-2 text-sm text-(--text-muted)">
              <MapPin className="size-4" aria-hidden="true" />
              {t.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col-reverse gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-(--text-muted)">
          © 2026 {profile.name}. {t.footerRights} {t.footer}
        </p>
        <UiSocialLinks />
      </div>
    </footer>
  );
}
