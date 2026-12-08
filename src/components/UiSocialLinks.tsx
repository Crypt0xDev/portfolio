'use client';

import { UiGitHubIcon, UiHackTheBoxIcon, UiLinkedInIcon } from '@/components/UiBrandIcons';
import { UiExternalLink } from '@/components/UiExternalLink';
import { GITHUB_URL, LINKEDIN_URL } from '@/config/constants';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const socials = [
  { label: 'GitHub', href: GITHUB_URL, Icon: UiGitHubIcon },
  { label: 'LinkedIn', href: LINKEDIN_URL || 'https://www.linkedin.com', Icon: UiLinkedInIcon },
  { label: 'HackTheBox', href: 'https://app.hackthebox.com', Icon: UiHackTheBoxIcon },
];

export function UiSocialLinks({ className, size = 'md' }: { className?: string; size?: 'md' | 'lg' }) {
  const { t } = useLang();

  return (
    <ul aria-label={t.footerSocial} className={cn('flex gap-2', className)}>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <UiExternalLink
            href={href}
            label={label}
            title={label}
            className={cn(
              'flex items-center justify-center rounded-full border border-white/10 text-(--text-muted) transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/5 hover:text-white',
              size === 'lg' ? 'size-12' : 'size-11',
            )}
          >
            <Icon className={size === 'lg' ? 'size-5' : 'size-[18px]'} />
          </UiExternalLink>
        </li>
      ))}
    </ul>
  );
}
