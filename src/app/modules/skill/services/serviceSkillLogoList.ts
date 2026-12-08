import type { TypeSkillLogo } from '../type';
import { serviceSkillGroupList } from './serviceSkillGroupList';

export function serviceSkillLogoList(): TypeSkillLogo[] {
  return serviceSkillGroupList().flatMap((g) =>
    g.items.flatMap((item) => (item.logo ? [{ name: item.name, logo: item.logo }] : [])),
  );
}
