'use client';

import type { CSSProperties } from 'react';
import { ArrowDown } from 'lucide-react';
import { UiGitHubIcon, UiLinkedInIcon } from '@/components/UiBrandIcons';
import { UiCvLink } from '@/components/UiCvLink';
import { UiExternalLink } from '@/components/UiExternalLink';
import { UiSocialLinks } from '@/components/UiSocialLinks';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { useMagnetic } from '@/hooks';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { serviceProfileGet } from './services';
import { UiProfileParticles, UiProfilePortrait, UiProfileRole } from './ui';

const order = (i: number) => ({ '--i': i }) as CSSProperties;

export function UiProfilePage() {
  const { t, lang } = useLang();
  const profile = serviceProfileGet();
  const primaryRef = useMagnetic<HTMLAnchorElement>();
  const githubRef = useMagnetic<HTMLAnchorElement>();

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative isolate grid items-center gap-12 pb-6 pt-24 sm:pb-20 sm:pt-36 lg:min-h-svh lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 lg:py-28 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] xl:gap-20"
    >
      <UiProfileParticles />
      <div className="min-w-0">
        <div className="hero-in flex items-center gap-4" style={order(0)}>
          <Badge
            variant="outline"
            render={<p />}
            className="h-auto gap-2 border-emerald-400/30 px-3 py-1 text-emerald-300"
          >
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            {profile.available ? t.available : t.busy}
          </Badge>
        </div>

        <h1
          id="inicio-titulo"
          className="mt-7 text-5xl font-bold leading-[0.95] tracking-tight text-white sm:text-7xl xl:text-8xl"
        >
          <span className="hero-rise inline-block" style={order(1)}>
            {t.greeting}
          </span>{' '}
          <span
            className="hero-rise inline-block bg-linear-to-r from-(--brand) to-(--brand-2) bg-clip-text pr-2 font-display text-6xl font-normal italic text-transparent sm:text-8xl xl:text-9xl"
            style={order(2)}
          >
            {profile.name}
          </span>
        </h1>

        <UiProfileRole className="hero-rise mt-5" style={order(3)} />

        <p
          className="hero-rise mt-5 max-w-[56ch] text-lg leading-relaxed text-(--text-muted) xl:text-xl"
          style={order(4)}
        >
          <span className="font-semibold text-white">{profile.headline[lang]}</span>{' '}
          {profile.intro[lang]}
        </p>

        <div className="hero-in mt-8 flex flex-wrap gap-3" style={order(5)}>
          <a
            ref={primaryRef}
            href="#proyectos"
            className={cn(buttonVariants({ size: 'pill-lg' }), 'group')}
          >
            {t.viewProjects}
            <ArrowDown
              className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
          <UiExternalLink
            ref={githubRef}
            href={profile.links.github}
            className={buttonVariants({ variant: 'line', size: 'pill-lg' })}
          >
            <UiGitHubIcon className="h-4 w-4" /> GitHub
          </UiExternalLink>
          {profile.cv && (
            <UiCvLink
              href={profile.cv}
              className={buttonVariants({ variant: 'line', size: 'pill-lg' })}
            />
          )}
          {profile.links.linkedin && (
            <UiExternalLink
              href={profile.links.linkedin}
              className={buttonVariants({ variant: 'line', size: 'pill-lg' })}
            >
              <UiLinkedInIcon className="h-4 w-4" /> LinkedIn
            </UiExternalLink>
          )}
        </div>

        <div className="hero-in mt-6" style={order(6)}>
          <UiSocialLinks size="lg" />
        </div>
      </div>

      <UiProfilePortrait
        name={profile.name}
        className="hero-rise order-first max-w-56 sm:max-w-[18rem] lg:order-0 lg:max-w-[20rem] xl:max-w-[24rem] 2xl:max-w-104"
        style={order(2)}
      />
    </section>
  );
}
