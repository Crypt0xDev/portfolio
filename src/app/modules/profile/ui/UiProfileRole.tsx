'use client';

import type { CSSProperties } from 'react';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useProfileTypewriter } from '../hooks';

export function UiProfileRole({ className, style }: { className?: string; style?: CSSProperties }) {
  const { t } = useLang();
  const text = useProfileTypewriter(t.role.words);

  return (
    <p className={cn('text-2xl font-semibold tracking-tight text-white sm:text-3xl', className)} style={style}>
      <span className="sr-only">{t.role.summary}</span>
      <span aria-hidden="true">
        {t.role.prefix}{' '}
        <span className="bg-linear-to-r from-(--brand) to-(--brand-2) bg-clip-text text-transparent">{text}</span>
        <span className="caret-blink ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] rounded-full bg-(--brand-2)" />
      </span>
    </p>
  );
}
