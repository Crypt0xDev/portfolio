import type { Localized } from '@/lib/i18n';

export type TypeAboutTimelineItem = {
  tag: string;
  title: Localized<string>;
  text: Localized<string>;
  link?: { href: string; label: Localized<string> };
};
