import type { TypeSkillGroup } from '../type';

const groups: TypeSkillGroup[] = [
  {
    area: { es: 'Frontend', en: 'Frontend' },
    items: [
      { name: 'React', logo: '/logos/react.svg' },
      { name: 'TypeScript', logo: '/logos/typescript.svg' },
      { name: 'Next.js', logo: '/logos/nextjs.svg' },
      { name: 'Astro', logo: '/logos/astro.svg' },
      { name: 'Tailwind CSS', logo: '/logos/tailwind.svg' },
      { name: 'Vite', logo: '/logos/vite.svg' },
    ],
  },
  {
    area: { es: 'Backend', en: 'Backend' },
    items: [
      { name: 'FastAPI', logo: '/logos/fastapi.svg' },
      { name: 'Laravel', logo: '/logos/laravel.svg' },
      { name: 'PostgreSQL', logo: '/logos/postgresql.svg' },
    ],
  },
  {
    area: { es: 'IA / ML', en: 'AI / ML' },
    items: [{ name: 'Python', logo: '/logos/python.svg' }, { name: 'XGBoost' }, { name: 'YOLOv8' }],
  },
  {
    area: { es: 'Ciberseguridad', en: 'Cybersecurity' },
    items: [{ name: 'Kali Linux' }, { name: 'HackTheBox' }, { name: 'TryHackMe' }],
  },
  {
    area: { es: 'Linux y herramientas', en: 'Linux and tooling' },
    items: [{ name: 'Linux', logo: '/logos/linux.svg' }, { name: 'BSPWM' }, { name: 'Git', logo: '/logos/git.svg' }],
  },
];

export function serviceSkillGroupList() {
  return groups;
}
