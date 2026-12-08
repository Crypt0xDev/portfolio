import type { Localized } from '@/lib/i18n';
import type { TypeProjectCategory } from './typeProjectCategory';
import type { TypeProjectRelated } from './typeProjectRelated';

export type TypeProject = {
  title: string;
  category: Localized<string>;
  categoryKey: TypeProjectCategory;
  description: Localized<string>;
  tags: string[];
  href?: string;
  related?: TypeProjectRelated[];
  demo: string;
  accent: string;
  featured?: boolean;
  screenshot?: string;
  highlights?: Localized<string[]>;
  codeNote?: Localized<string>;
  demoNote?: Localized<string>;
};
