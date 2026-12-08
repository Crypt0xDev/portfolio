'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { UiLogo } from '@/components/UiLogo';
import { buttonVariants } from '@/components/ui/button';
import { useSpotlight } from '@/hooks';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function UiNotFoundPage() {
  const { t } = useLang();
  const spotlight = useSpotlight<HTMLDivElement>();

  // El título de la pestaña sigue el idioma elegido.
  // Next.js puede insertar su <title> después de hidratar, así que se vuelve a aplicar si cambia.
  useEffect(() => {
    const apply = () => {
      const next = document.title.replace(/^[^|]+/, `${t.notFound.metaTitle} `);
      if (document.title !== next) document.title = next;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [t.notFound.metaTitle]);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid absolute inset-0" />
        <div ref={spotlight} className="bg-grid-spot absolute inset-0" />
      </div>

      <header className="flex justify-center px-5 pt-6">
        <Link
          href="/"
          aria-label={t.notFound.home}
          className="group/logo flex size-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-white/25"
        >
          <UiLogo className="size-7 transition-transform duration-300 group-hover/logo:-rotate-6 group-hover/logo:scale-110" />
        </Link>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-16 text-center">
        <p
          aria-hidden="true"
          className="hero-in select-none bg-linear-to-r from-(--brand) to-(--brand-2) bg-clip-text pr-[0.06em] font-display text-[clamp(8rem,30vw,18rem)] italic leading-[0.85] text-transparent"
          style={{ '--i': 0 } as React.CSSProperties}
        >
          404
        </p>
        <p
          className="hero-in mt-6 font-mono text-xs uppercase tracking-wider text-(--brand)"
          style={{ '--i': 1 } as React.CSSProperties}
        >
          {t.notFound.code}
        </p>
        <h1
          className="hero-in mt-3 text-3xl font-bold tracking-tight text-white sm:text-5xl"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          {t.notFound.title}
        </h1>
        <p
          className="hero-in mt-4 max-w-[50ch] text-lg leading-relaxed text-(--text-muted)"
          style={{ '--i': 3 } as React.CSSProperties}
        >
          {t.notFound.text}
        </p>
        <div
          className="hero-in mt-8 flex flex-wrap justify-center gap-3"
          style={{ '--i': 4 } as React.CSSProperties}
        >
          <Link href="/" className={cn(buttonVariants({ size: 'pill-lg' }), 'group')}>
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            {t.notFound.home}
          </Link>
          <Link href="/#proyectos" className={cn(buttonVariants({ variant: 'line', size: 'pill-lg' }), 'group')}>
            {t.notFound.projects}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </main>
    </>
  );
}
