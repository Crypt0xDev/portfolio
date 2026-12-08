'use client';

import type { ComponentProps } from 'react';
import { useLang } from '@/lib/i18n';

export function UiExternalLink({
  href,
  label,
  children,
  ...props
}: ComponentProps<'a'> & { href: string; label?: string }) {
  const { t } = useLang();

  return (
    <a
      {...props}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label ? `${label} (${t.opensNewTab})` : undefined}
    >
      {children}
      {!label && <span className="sr-only"> ({t.opensNewTab})</span>}
    </a>
  );
}
