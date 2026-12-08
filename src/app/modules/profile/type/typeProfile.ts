import type { Localized } from '@/lib/i18n';

export type TypeProfile = {
  name: string;
  role: Localized<string>;
  school: Localized<string>;
  headline: Localized<string>;
  intro: Localized<string>;
  available: boolean;
  email: string;
  links: { github: string; linkedin: string };
  cv: string;
};
