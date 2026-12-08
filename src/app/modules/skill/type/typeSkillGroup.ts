import type { Localized } from '@/lib/i18n';

export type TypeSkillItem = { name: string; logo?: string };

export type TypeSkillGroup = { area: Localized<string>; items: TypeSkillItem[] };
