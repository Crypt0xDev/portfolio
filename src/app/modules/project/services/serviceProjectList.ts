import type { TypeProject } from '../type';

const projects: TypeProject[] = [
  {
    title: 'Fraud Detector',
    category: { es: 'IA / ML', en: 'AI / ML' },
    categoryKey: 'IA / ML',
    description: {
      es: 'Panel que dice si una transacción parece fraude y qué datos influyeron. Usa un modelo XGBoost entrenado con datos simulados.',
      en: 'Dashboard that tells whether a transaction looks like fraud and which data drove the score. It uses an XGBoost model trained on simulated data.',
    },
    tags: ['Next.js', 'FastAPI', 'XGBoost'],
    href: 'https://github.com/Crypt0xDev/frontend-fraud-detector',
    related: [
      {
        label: { es: 'Ver API', en: 'View API' },
        note: { es: 'FastAPI que sirve el modelo', en: 'FastAPI service that serves the model' },
        href: 'https://github.com/Crypt0xDev/backend-fraud-detector',
      },
      {
        label: { es: 'Ver entrenamiento', en: 'View training' },
        note: {
          es: 'Cómo se entrenó y evaluó XGBoost',
          en: 'How the XGBoost model was trained and evaluated',
        },
        href: 'https://github.com/Crypt0xDev/ml-fraud-training',
      },
    ],
    demo: 'https://frontend-fraud-detector.vercel.app',
    accent: 'from-violet-500 to-cyan-400',
    featured: true,
    screenshot: '/projects/fraud-detector-demo.jpg',
    codeNote: { es: 'Next.js, TypeScript y shadcn/ui', en: 'Next.js, TypeScript and shadcn/ui' },
    demoNote: {
      es: 'La demo pública usa transacciones de ejemplo.',
      en: 'The public demo uses sample transactions.',
    },
  },
  {
    title: 'Detección de EPP',
    category: { es: 'IA / ML', en: 'AI / ML' },
    categoryKey: 'IA / ML',
    description: {
      es: 'App en tiempo real que detecta el uso de casco en imágenes y video con YOLOv8, con alertas automáticas por WhatsApp.',
      en: 'Real-time app that detects hard-hat use in images and video with YOLOv8, with automatic WhatsApp alerts.',
    },
    tags: ['YOLOv8', 'FastAPI', 'Computer Vision'],
    href: 'https://github.com/Crypt0xDev/ppe-helmet-detection-web',
    demo: 'https://ppe-helmet-detection-web.vercel.app',
    featured: true,
    screenshot: '/projects/ppe-demo.jpg',
    accent: 'from-lime-400 to-emerald-500',
  },
  {
    title: 'Crypt0xDev Platform',
    category: { es: 'Frontend', en: 'Frontend' },
    categoryKey: 'Frontend',
    description: {
      es: 'Biblioteca técnica en español e inglés. Reúne artículos y notas de laboratorio en Astro e incluye búsqueda de texto que funciona sin conexión.',
      en: 'Technical library in Spanish and English. Built with Astro, it brings together articles and lab notes with offline full-text search.',
    },
    tags: ['Astro', 'TypeScript', 'i18n'],
    href: 'https://github.com/Crypt0xDev/Crypt0xDev-Platform',
    demo: 'https://crypt0xdev.vercel.app',
    featured: true,
    screenshot: '/projects/crypt0xdev-demo.jpg',
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    title: 'Landing Corporate Softtech',
    category: { es: 'Frontend', en: 'Frontend' },
    categoryKey: 'Frontend',
    description: {
      es: 'Landing profesional para empresa de software y seguridad en Perú, con i18n ES/EN, modo oscuro y animaciones.',
      en: 'Professional landing page for a software and security company in Peru, with ES/EN i18n, dark mode and animations.',
    },
    tags: ['Next.js 16', 'React 19', 'Tailwind CSS'],
    href: 'https://github.com/Crypt0xDev/landing-corporate-softtech',
    demo: 'https://landing-corporate-softtech.vercel.app',
    accent: 'from-fuchsia-500 to-violet-600',
  },
  {
    title: 'Taskflow',
    category: { es: 'Full stack', en: 'Full stack' },
    categoryKey: 'Full stack',
    description: {
      es: 'Aplicación web de productividad para gestionar tareas, con API REST, autenticación y panel web en Laravel.',
      en: 'Task management and productivity web app with a REST API, authentication and a web panel built with Laravel.',
    },
    tags: ['Laravel', 'Tailwind CSS', 'PostgreSQL', 'Blade'],
    href: 'https://github.com/Crypt0xDev/taskflow',
    demo: '',
    accent: 'from-teal-400 to-green-500',
  },
  {
    title: 'SaaS Services',
    category: { es: 'Full stack', en: 'Full stack' },
    categoryKey: 'Full stack',
    description: {
      es: 'Panel administrativo multi-tenant para gestionar servicios, reservas, clientes, roles y facturación.',
      en: 'Multi-tenant admin panel to manage services, bookings, clients, roles and billing.',
    },
    tags: ['Next.js', 'React', 'FastAPI', 'PostgreSQL'],
    demo: 'https://frontend-saas-services.vercel.app',
    accent: 'from-sky-400 to-indigo-500',
  },
  {
    title: 'Manual Completo',
    category: { es: 'Full stack', en: 'Full stack' },
    categoryKey: 'Full stack',
    description: {
      es: 'Manuales paso a paso privados para dispositivos, red y herramientas, con seguimiento de progreso e historial.',
      en: 'Private step-by-step manuals for devices, networking and tools, with progress tracking and history.',
    },
    tags: ['Next.js 16', 'shadcn/ui', 'Neon Postgres'],
    demo: 'https://manual-completo.vercel.app',
    accent: 'from-amber-400 to-rose-500',
  },
  {
    title: 'Academic Education Skills',
    category: { es: 'IA / ML', en: 'AI / ML' },
    categoryKey: 'IA / ML',
    description: {
      es: 'Habilidades para agentes de código en educación: planeación de clases, evaluación, redacción académica y tutorías de matemáticas, física y programación.',
      en: 'Skills for coding agents in education: lesson planning, assessment, academic writing and tutoring in math, physics and programming.',
    },
    tags: ['Python', 'Agent skills', 'Education'],
    href: 'https://github.com/Crypt0xDev/academic-education-skills',
    demo: '',
    accent: 'from-indigo-400 to-violet-500',
  },
];

export function serviceProjectList(filter?: { featured?: boolean }) {
  if (filter?.featured === undefined) return projects;
  return projects.filter((p) => Boolean(p.featured) === filter.featured);
}
