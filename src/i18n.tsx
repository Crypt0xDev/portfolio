'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { Lang } from '@/data/content';

export const ui = {
  es: {
    nav: {
      inicio: 'Inicio',
      formacion: 'Formación',
      proyectos: 'Proyectos',
      'sobre-mi': 'Sobre mí',
      certificados: 'Certificados',
      contacto: 'Contacto',
    },
    available: 'Abierto a oportunidades',
    busy: 'Ocupado',
    greeting: 'Hola, soy',
    viewProjects: 'Ver proyectos',
    contactMe: 'Contáctame',
    sections: {
      formacion: 'Formación y certificados',
      proyectos: 'Proyectos',
      'sobre-mi': 'Sobre mí',
      certificados: 'Certificados',
    } as Record<string, string>,
    presentLabel: 'Presentación',
    degree: 'Ingeniería de Sistemas e Informática',
    degreeStatus: 'Estudios universitarios en curso',
    degreeNote: 'Mis proyectos combinan lo que aprendo en la carrera con práctica por mi cuenta.',
    contactFallback: 'Por ahora puedes conocer mi trabajo en GitHub, donde está el código de cada proyecto.',
    filterLabel: 'Filtrar proyectos',
    filters: {
      Todos: 'Todos',
      Frontend: 'Frontend',
      'Full stack': 'Full stack',
      'IA / ML': 'IA / ML',
    },
    filterAll: 'Todos',
    demo: 'Demo',
    code: 'Código',
    demoOf: 'Demo de',
    codeOf: 'Código de',
    stackLabel: 'Tecnologías que encontrarás en mis proyectos',
    certificatesLabel: 'Certificados',
    certificateInProgress: 'En curso',
    certificatesEarned: 'Obtenidos',
    viewCertificate: 'Ver certificado',
    closeLabel: 'Cerrar',
    contactTitle: 'Contacto',
    contactText: 'Si buscas a alguien para prácticas o un primer proyecto de frontend, escríbeme. Te puedo explicar cómo construí cualquiera de estos proyectos.',
    sendEmail: 'Enviar correo',
    copyEmail: 'Copiar correo',
    copied: '¡Copiado!',
    footer: 'Hecho con Next.js y Tailwind.',
    contactHeading: '¿Tienes un proyecto o una práctica en mente?',
    lookingForLabel: 'Busco:',
    lookingFor: 'prácticas o un primer proyecto frontend',
    locationLabel: 'Ubicación:',
    location: 'Perú (UTC−5)',
    githubDesc: 'código de todos mis proyectos',
    linkedinDesc: 'formación y experiencia',
    backToTop: 'Volver arriba',
    prev: 'Anterior:',
    next: 'Siguiente:',
    pagerLabel: 'Navegación entre secciones',
    menuLabel: 'Principal',
    langLabel: 'Idioma',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    filterGroup: 'Filtrar proyectos',
    openSection: 'Abrir sección',
    skipToContent: 'Saltar a los proyectos',
    switchLang: 'Ver en inglés',
    featuredProjects: 'Proyectos destacados',
    tryDemo: 'Probar demo',
    viewFrontend: 'Ver frontend',
    viewCode: 'Ver código',
    demoCaption: 'Captura de la demo pública',
    showMore: (n: number) => `Ver más proyectos (${n})`,
    showLess: 'Ver menos proyectos',
    evidence: 'Evidencia',
    startHere: 'Empieza por aquí',
    featuredSummary: 'Riesgo de fraude por transacción',
    featuredLabel: 'Proyecto destacado',
    openDemo: 'Abrir demo',
    reviewCode: 'Revisar el código',
    frontendCode: 'Frontend',
    screenshotCaption: 'Captura de la página pública de la demo, con transacciones de ejemplo.',
    illustration: 'Ilustración',
    moreProjects: 'Otros proyectos',
    showing: (n: number) => `Mostrando ${n} ${n === 1 ? 'proyecto' : 'proyectos'}`,
  },
  en: {
    nav: {
      inicio: 'Home',
      formacion: 'Education',
      proyectos: 'Projects',
      'sobre-mi': 'About',
      certificados: 'Certificates',
      contacto: 'Contact',
    },
    available: 'Open to opportunities',
    busy: 'Busy',
    greeting: "Hi, I'm",
    viewProjects: 'View projects',
    contactMe: 'Contact me',
    sections: { formacion: 'Education and certificates', proyectos: 'Projects', 'sobre-mi': 'About', certificados: 'Certificates' },
    presentLabel: 'Introduction',
    degree: 'Systems and Computer Engineering',
    degreeStatus: 'Degree in progress',
    degreeNote: 'My projects combine what I learn in my degree with practice on my own.',
    contactFallback: 'For now you can see my work on GitHub, where the code for every project lives.',
    filterLabel: 'Filter projects',
    filters: {
      Todos: 'All',
      Frontend: 'Frontend',
      'Full stack': 'Full stack',
      'IA / ML': 'AI / ML',
    },
    filterAll: 'All',
    demo: 'Demo',
    code: 'Code',
    demoOf: 'Demo of',
    codeOf: 'Code of',
    stackLabel: 'Technologies used in my projects',
    certificatesLabel: 'Certificates',
    certificateInProgress: 'In progress',
    certificatesEarned: 'Earned',
    viewCertificate: 'View certificate',
    closeLabel: 'Close',
    contactTitle: 'Contact',
    contactText: "If you’re looking for someone for an internship or a first frontend project, write to me. I can walk you through how I built any of these projects.",
    sendEmail: 'Send email',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    footer: 'Built with Next.js and Tailwind.',
    contactHeading: 'Have a project or an internship in mind?',
    lookingForLabel: 'Looking for:',
    lookingFor: 'an internship or a first frontend project',
    locationLabel: 'Location:',
    location: 'Peru (UTC−5)',
    githubDesc: 'code for all my projects',
    linkedinDesc: 'education and experience',
    backToTop: 'Back to top',
    prev: 'Previous:',
    next: 'Next:',
    pagerLabel: 'Section navigation',
    menuLabel: 'Main',
    langLabel: 'Language',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    filterGroup: 'Filter projects',
    openSection: 'Open section',
    skipToContent: 'Skip to projects',
    switchLang: 'Ver en español',
    featuredProjects: 'Featured projects',
    tryDemo: 'Try the demo',
    viewFrontend: 'View frontend',
    viewCode: 'View code',
    demoCaption: 'Screenshot of the public demo',
    showMore: (n: number) => `See more projects (${n})`,
    showLess: 'See fewer projects',
    evidence: 'Evidence',
    startHere: 'Start here',
    featuredSummary: 'Fraud risk for each transaction',
    featuredLabel: 'Featured project',
    openDemo: 'Open demo',
    reviewCode: 'Review the code',
    frontendCode: 'Frontend',
    screenshotCaption: 'Screenshot of the public demo page, with sample transactions.',
    illustration: 'Illustration',
    moreProjects: 'More projects',
    showing: (n: number) => `Showing ${n} ${n === 1 ? 'project' : 'projects'}`,
  },
};

export type Dict = typeof ui.es;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const LangContext = createContext<Ctx>({ lang: 'es', setLang: () => {}, t: ui.es });

const LANG_EVENT = 'langchange';

function subscribeLang(cb: () => void) {
  window.addEventListener(LANG_EVENT, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(LANG_EVENT, cb);
    window.removeEventListener('storage', cb);
  };
}
function getLangSnapshot(): Lang {
  const saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'es') return saved;
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'es';
}
const getServerLang = (): Lang => 'es';

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getLangSnapshot, getServerLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    localStorage.setItem('lang', l);
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, t: ui[lang] }}>{children}</LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
