'use client';

import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function UiAboutPhoto({ name, className }: { name: string; className?: string }) {
  const { t } = useLang();

  return (
    <figure className={cn('reveal-media relative mx-auto size-60 shrink-0 sm:size-72 xl:size-80 2xl:size-96', className)}>
      <div
        aria-hidden="true"
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand)_40%,transparent),transparent)] blur-2xl"
      />
      <div aria-hidden="true" className="ring-spin absolute -inset-1.5 rounded-full" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/me.jpg"
        alt={`${t.photoOf} ${name}`}
        width={400}
        height={400}
        loading="lazy"
        className="relative size-full rounded-full border-[6px] border-(--bg) object-cover"
      />
    </figure>
  );
}
