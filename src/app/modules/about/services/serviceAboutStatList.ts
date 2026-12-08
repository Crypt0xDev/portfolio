import { serviceProjectList } from '../../project/services';
import type { TypeAboutStat } from '../type';

export function serviceAboutStatList(): TypeAboutStat[] {
  const projects = serviceProjectList();
  return [
    { value: projects.length, label: { es: 'proyectos publicados', en: 'published projects' } },
    { value: projects.filter((p) => p.demo).length, label: { es: 'demos en línea', en: 'live demos' } },
    {
      value: new Set(projects.map((p) => p.categoryKey)).size,
      label: { es: 'áreas: frontend, full stack e IA', en: 'areas: frontend, full stack and AI' },
    },
  ];
}
