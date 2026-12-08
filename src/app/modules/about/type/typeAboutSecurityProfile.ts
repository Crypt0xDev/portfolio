import type { Localized } from '@/lib/i18n';

export type TypeAboutSecurityProfile = {
  platform: string;
  detail: Localized<string>;
  href: string;
};
