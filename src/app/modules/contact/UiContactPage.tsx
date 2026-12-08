'use client';

import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Check, Clock, Copy, Mail, MapPin, Target } from 'lucide-react';
import { UiGitHubIcon, UiLinkedInIcon } from '@/components/UiBrandIcons';
import { UiExternalLink } from '@/components/UiExternalLink';
import { UiSectionTitle } from '@/components/UiSectionTitle';
import { Button, buttonVariants } from '@/components/ui/button';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { serviceProfileGet } from '../profile/services';
import { useContactCopyEmail, useContactLocalTime } from './hooks';
import { UiContactForm } from './ui';

const PLATFORM_URL = 'https://crypt0xdev.vercel.app';

const rowClass =
  'group flex min-h-18 min-w-0 flex-1 items-center gap-4 rounded-2xl border border-white/10 bg-(--surface)/60 px-4 py-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/5';

function RowBody({ icon, title, description, arrow }: { icon: ReactNode; title: string; description: string; arrow: ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-linear-to-br from-white/10 to-transparent text-white [&_svg]:size-[18px]"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-white">{title}</span>
        <span className="block text-sm wrap-anywhere text-(--text-muted)">{description}</span>
      </span>
      <span
        aria-hidden="true"
        className="text-(--text-muted) transition duration-300 group-hover:translate-x-0.5 group-hover:text-white [&_svg]:size-4"
      >
        {arrow}
      </span>
    </>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/3 p-4">
      <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-(--text-muted) [&_svg]:size-3.5 [&_svg]:text-(--brand)">
        {icon}
        {label}
      </dt>
      <dd className="mt-1.5 font-medium leading-snug text-white">{value}</dd>
    </div>
  );
}

export function UiContactPage() {
  const { t, lang } = useLang();
  const profile = serviceProfileGet();
  const { copied, copy } = useContactCopyEmail(profile.email);
  const time = useContactLocalTime('America/Lima', lang === 'es' ? 'es-PE' : 'en-US');
  const hasDirect = Boolean(profile.email || profile.links.linkedin);

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="section-grid pt-14 sm:pt-20 xl:pt-28">
      <UiSectionTitle id="contacto-titulo" index="05" title={t.contactTitle} />

      <div className="reveal relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/2 p-6 sm:p-10 xl:p-14">
        <div
          aria-hidden="true"
          className="absolute -left-24 -top-24 size-80 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand)_30%,transparent),transparent)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 -right-16 size-96 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand-2)_22%,transparent),transparent)] blur-2xl"
        />
        <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />

        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 2xl:gap-24">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex size-1.5" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              {profile.available ? t.available : t.busy}
            </p>

            <h3 className="mt-6 max-w-[16ch] font-display text-4xl italic leading-[1.05] text-white sm:text-5xl xl:text-6xl">
              {t.contactHeading}
            </h3>
            <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-(--text-muted)">
              {hasDirect ? t.contactText : t.contactFallback}
            </p>

            <div className="mt-8">
              {profile.email ? (
                <a href={`mailto:${profile.email}`} className={cn(buttonVariants({ size: 'pill-lg' }), 'group')}>
                  <Mail aria-hidden="true" /> {t.contact.writeMe}
                  <ArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              ) : (
                <UiExternalLink href={profile.links.github} className={cn(buttonVariants({ size: 'pill-lg' }), 'group')}>
                  <UiGitHubIcon className="size-4" /> {t.contact.seeGithub}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </UiExternalLink>
              )}
            </div>

            <dl className="mt-10 grid gap-3 sm:grid-cols-3">
              <Fact icon={<Target aria-hidden="true" />} label={t.contact.lookingFor} value={t.lookingFor} />
              <Fact icon={<MapPin aria-hidden="true" />} label={t.contact.location} value={t.location} />
              <Fact icon={<Clock aria-hidden="true" />} label={t.contact.localTime} value={time ? `${time} · Lima` : 'UTC−5'} />
            </dl>
          </div>

          <div className="min-w-0">
            <h4 className="font-mono text-xs uppercase tracking-wider text-(--brand)">{t.contact.channels}</h4>
            <ul className="mt-5 grid gap-3">
              {profile.email && (
                <li className="flex gap-2">
                  <a href={`mailto:${profile.email}`} className={rowClass}>
                    <RowBody icon={<Mail />} title={t.sendEmail} description={profile.email} arrow={<ArrowRight />} />
                  </a>
                  <Button
                    variant="outline"
                    onClick={copy}
                    aria-label={copied ? t.copied : t.copyEmail}
                    title={t.copyEmail}
                    className="h-auto w-14 rounded-2xl bg-transparent text-(--text-muted) hover:border-white/25 hover:bg-white/5 hover:text-white dark:bg-transparent dark:hover:bg-white/5"
                  >
                    {copied ? (
                      <Check className="animate-in fade-in zoom-in-50 text-emerald-300 duration-300" aria-hidden="true" />
                    ) : (
                      <Copy aria-hidden="true" />
                    )}
                  </Button>
                  <span className="sr-only" aria-live="polite">
                    {copied ? t.copied : ''}
                  </span>
                </li>
              )}
              {profile.links.linkedin && (
                <li className="flex">
                  <UiExternalLink href={profile.links.linkedin} className={rowClass}>
                    <RowBody
                      icon={<UiLinkedInIcon />}
                      title="LinkedIn"
                      description={t.linkedinDesc}
                      arrow={<ArrowUpRight />}
                    />
                  </UiExternalLink>
                </li>
              )}
              <li className="flex">
                <UiExternalLink href={profile.links.github} className={rowClass}>
                  <RowBody
                    icon={<UiGitHubIcon />}
                    title="GitHub"
                    description={`@${profile.links.github.split('/').pop()} · ${t.githubDesc}`}
                    arrow={<ArrowUpRight />}
                  />
                </UiExternalLink>
              </li>
              <li className="flex">
                <UiExternalLink href={PLATFORM_URL} className={rowClass}>
                  <RowBody
                    icon={<BookOpen />}
                    title="Crypt0xDev Platform"
                    description={t.contact.platformDesc}
                    arrow={<ArrowUpRight />}
                  />
                </UiExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative mt-12 border-t border-white/10 pt-10 lg:mt-14 lg:pt-12">
          <div className="max-w-4xl">
            <UiContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
