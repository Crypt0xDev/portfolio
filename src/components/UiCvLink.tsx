'use client';

import { Download } from 'lucide-react';
import { UiExternalLink } from '@/components/UiExternalLink';
import { useLang } from '@/lib/i18n';

export function UiCvLink({ href, className, iconClassName = 'size-4' }: { href: string; className: string; iconClassName?: string }) {
  const { t } = useLang();
  const content = (
    <>
      <Download className={iconClassName} aria-hidden="true" />
      <span className="link-underline">{t.downloadCv}</span>
      <span className="sr-only"> ({t.cvFormat})</span>
    </>
  );

  if (/^https?:\/\//.test(href)) {
    return (
      <UiExternalLink href={href} className={className}>
        {content}
      </UiExternalLink>
    );
  }

  return (
    <a href={href} download className={className}>
      {content}
    </a>
  );
}
