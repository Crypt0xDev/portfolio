export type Lang = 'es' | 'en';
export type Localized<T> = Record<Lang, T>;

export const profile = {
  name: 'Alexis',
  role: {
    es: 'Desarrollador web en formación',
    en: 'Student web developer',
  } as Localized<string>,
  school: {
    es: 'Ingeniería de Sistemas e Informática · UNSM, Perú',
    en: 'Systems and Computer Engineering · UNSM, Peru',
  } as Localized<string>,
  headline: {
    es: 'Estudio Ingeniería de Sistemas e Informática en la Universidad Nacional de San Martín, en Perú.',
    en: 'I study Systems and Computer Engineering at Universidad Nacional de San Martín in Peru.',
  } as Localized<string>,
  intro: {
    es: 'Desarrollo aplicaciones web con React y TypeScript; la que más me gusta explicar es Fraud Detector, un panel que muestra por qué una transacción parece fraude.',
    en: 'I build web apps with React and TypeScript. The one I most enjoy explaining is Fraud Detector, a dashboard that shows why a transaction looks like fraud.',
  } as Localized<string>,
  available: true,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '',
  links: {
    github: 'https://github.com/Crypt0xDev',
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() || '',
  },
};

export const about: Localized<string[]> = {
  es: [
    'Me gusta entender cómo funciona algo y poder explicárselo a otra persona. Por eso dividí **Fraud Detector** en tres repositorios: el frontend, la API y el entrenamiento del modelo. Así puedo mostrar qué datos entran, qué devuelve el modelo y cómo lo presenta el panel.',
    'En **Crypt0xDev Platform** publico mis writeups y notas de laboratorio de seguridad, en español e inglés. Escribirlos me obliga a ordenar lo que aprendo.',
    'Ahora sigo estudiando seguridad de aplicaciones web y busco prácticas o un primer proyecto donde pueda aportar en frontend.',
  ],
  en: [
    'I like understanding how something works well enough to explain it to someone else. That’s why I split **Fraud Detector** into three repositories: the frontend, the API and the model training. That way I can show what data goes in, what the model returns and how the dashboard presents it.',
    'On **Crypt0xDev Platform** I publish my security writeups and lab notes in Spanish and English. Writing them forces me to organize what I learn.',
    'I’m still studying web application security, and I’m looking for an internship or a first project where I can contribute on the frontend.',
  ],
};

export type Certificate = {
  name: string;
  issuer: string;
  status: 'obtenido' | 'en curso';
  year?: string;
  image?: string;
  description?: Localized<string>;
  /** Periodo confirmado en el certificado. */
  period?: Localized<string>;
};
export const certificates: Certificate[] = [
  {
    name: 'Programación Web con Laravel 10',
    issuer: 'CTI · UNSM',
    status: 'obtenido',
    year: '2026',
    image: '/certificates/laravel-10.jpg',
    period: { es: 'Julio – agosto 2026 · 80 horas', en: 'July – August 2026 · 80 hours' },
    description: {
      es: 'Taller de 80 horas sobre desarrollo web con Laravel 10 en el CTI de la UNSM, de julio a agosto de 2026.',
      en: '80-hour workshop on web development with Laravel 10 at the CTI of UNSM, from July to August 2026.',
    },
  },
];

export const projects: {
  title: string;
  category: Localized<string>;
  categoryKey: 'Frontend' | 'Full stack' | 'IA / ML';
  description: Localized<string>;
  tags: string[];
  href?: string;
  related?: { label: Localized<string>; note?: Localized<string>; href: string }[];
  demo: string;
  accent: string;
  /** Proyecto que se muestra primero, con evidencia ampliada. */
  featured?: boolean;
  /** Captura real del proyecto (si no hay, se usa la ilustración). */
  screenshot?: string;
  highlights?: Localized<string[]>;
  codeNote?: Localized<string>;
  demoNote?: Localized<string>;
}[] = [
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
        note: { es: 'Cómo se entrenó y evaluó XGBoost', en: 'How the XGBoost model was trained and evaluated' },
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

export const skills: { name: string; logo: string }[] = [
  { name: 'React', logo: '/logos/react.svg' },
  { name: 'TypeScript', logo: '/logos/typescript.svg' },
  { name: 'Next.js', logo: '/logos/nextjs.svg' },
  { name: 'Astro', logo: '/logos/astro.svg' },
  { name: 'Tailwind CSS', logo: '/logos/tailwind.svg' },
  { name: 'FastAPI', logo: '/logos/fastapi.svg' },
  { name: 'Laravel', logo: '/logos/laravel.svg' },
];
