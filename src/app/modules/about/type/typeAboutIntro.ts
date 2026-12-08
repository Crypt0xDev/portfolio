import type { Localized } from '@/lib/i18n';

export type TypeAboutIntro = {
  quote: Localized<string>;
  paragraphs: Localized<string[]>;
  now: Localized<string[]>;
};
