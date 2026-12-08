'use client';

import type { CSSProperties } from 'react';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export function UiProfilePortrait({
  name,
  className,
  style,
}: {
  name: string;
  className?: string;
  style?: CSSProperties;
}) {
  const { t } = useLang();

  return (
    <figure className={cn('relative mx-auto w-full', className)} style={style}>
      <div
        aria-hidden="true"
        className="absolute -inset-12 -z-10 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklch,var(--brand)_45%,transparent),transparent)] opacity-80 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-6 -top-6 -z-10 size-28 rounded-3xl border border-white/10 bg-[radial-gradient(var(--color-white)_1px,transparent_1px)] [background-size:12px_12px] opacity-20"
      />

      <div className="rounded-t-full rounded-b-[2.5rem] bg-linear-to-b from-(--brand) via-(--brand-2)/60 to-transparent p-[2px]">
        <div className="overflow-hidden rounded-t-full rounded-b-[2.4rem] bg-(--surface)">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/me.jpg"
            alt={`${t.photoOf} ${name}`}
            width={400}
            height={500}
            fetchPriority="high"
            className="aspect-4/5 w-full object-cover object-[50%_35%]"
          />
        </div>
      </div>

    </figure>
  );
}
