'use client';

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';
import { EVENTS, STORAGE_KEYS } from '@/config/constants';

export type Lang = 'es' | 'en';
export type Localized<T> = Record<Lang, T>;

export const ui = {
  es: {
    nav: {
      inicio: 'Inicio',
      formacion: 'Formación',
      proyectos: 'Proyectos',
      habilidades: 'Habilidades',
      'sobre-mi': 'Sobre mí',
      certificados: 'Certificados',
      contacto: 'Contacto',
    },
    available: 'Abierto a oportunidades',
    busy: 'Ocupado',
    greeting: 'Hola, soy',
    viewProjects: 'Ver proyectos',
    sections: {
      formacion: 'Formación y certificados',
      proyectos: 'Proyectos',
      'sobre-mi': 'Sobre mí',
      certificados: 'Certificados',
    } as Record<string, string>,
    degree: 'Ingeniería de Sistemas e Informática',
    degreeStatus: 'Estudios universitarios en curso',
    degreeNote: 'Mis proyectos combinan lo que aprendo en la carrera con práctica por mi cuenta.',
    contactFallback:
      'Por ahora puedes conocer mi trabajo en GitHub, donde está el código de cada proyecto.',
    viewCertificate: 'Ver certificado',
    closeLabel: 'Cerrar',
    contactTitle: 'Contacto',
    contactText:
      'Si buscas a alguien para prácticas o un primer proyecto de desarrollo web, backend o sistemas, escríbeme. Te puedo explicar cómo construí cualquiera de estos proyectos.',
    sendEmail: 'Enviar correo',
    copyEmail: 'Copiar correo',
    copied: '¡Copiado!',
    footer: 'Hecho con Next.js y Tailwind.',
    downloadCv: 'Descargar CV',
    cvFormat: 'PDF',
    notFound: {
      code: 'Error 404',
      metaTitle: 'Página no encontrada',
      title: 'Esta página no existe',
      text: 'Puede que el enlace esté mal escrito o que la página se haya movido. Desde el inicio puedes ver todos mis proyectos.',
      home: 'Volver al inicio',
      projects: 'Ver proyectos',
    },
    footerRights: 'Todos los derechos reservados.',
    contactHeading: '¿Tienes un proyecto o una práctica en mente?',
    lookingFor: 'prácticas o un primer proyecto en desarrollo web, backend o sistemas',
    location: 'Perú (UTC−5)',
    githubDesc: 'código de todos mis proyectos',
    linkedinDesc: 'formación y experiencia',
    backToTop: 'Volver arriba',
    menuLabel: 'Principal',
    themeToLight: 'Cambiar a tema claro',
    themeToDark: 'Cambiar a tema oscuro',
    skipToContent: 'Saltar al contenido principal',
    opensNewTab: 'se abre en una pestaña nueva',
    tagsLabel: 'Tecnologías',
    photoOf: 'Foto de',
    footerSocial: 'Redes',
    footerAbout:
      'Portafolio personal. Construyo aplicaciones web completas y aprendo seguridad de aplicaciones.',
    footerQuick: 'Enlaces rápidos',
    footerContact: 'Contacto',
    role: {
      prefix: 'Me enfoco en',
      words: ['desarrollo web', 'backend', 'sistemas', 'ciberseguridad'],
      summary: 'Me enfoco en desarrollo web, backend, sistemas y ciberseguridad.',
    },
    skills: {
      intro: 'Las tecnologías que uso en mis proyectos, agrupadas por área.',
      count: (n: number) => `${n} ${n === 1 ? 'tecnología' : 'tecnologías'}`,
    },
    contact: {
      eyebrow: 'Hablemos',
      localTime: 'Hora local',
      lookingFor: 'Busco',
      location: 'Ubicación',
      channels: 'Dónde encontrarme',
      platformDesc: 'writeups y notas de laboratorio',
      writeMe: 'Escríbeme',
      seeGithub: 'Ver mi GitHub',
      form: {
        title: 'Envíame un mensaje',
        text: 'Cuéntame en qué estás trabajando y te respondo por correo.',
        name: 'Nombre',
        email: 'Correo',
        subject: 'Asunto',
        message: 'Mensaje',
        namePlaceholder: 'Tu nombre',
        emailPlaceholder: 'tu@correo.com',
        subjectPlaceholder: 'Práctica, proyecto, consulta…',
        messagePlaceholder: 'Escribe tu mensaje',
        required: 'Obligatorio',
        send: 'Enviar mensaje',
        sending: 'Enviando…',
        success: '¡Gracias! Tu mensaje llegó. Te respondo pronto.',
        error: 'No se pudo enviar. Inténtalo de nuevo o escríbeme directo al correo.',
        mailtoNote: 'Al enviar se abrirá tu app de correo con el mensaje listo.',
        errors: {
          name: 'Escribe tu nombre.',
          email: 'Escribe un correo válido.',
          message: 'Escribe un mensaje de al menos 10 caracteres.',
        },
      },
    },
    about: {
      facts: 'Datos rápidos',
      factTitle: 'Perfil',
      factTitleValue: 'Desarrollador full stack en formación',
      factUniversity: 'Universidad',
      factLocation: 'Ubicación',
      factEmail: 'Correo',
      statsTitle: 'En números',
      journeyTitle: 'Ruta de ciberseguridad',
      nowTitle: 'Ahora mismo',
      principlesTitle: 'Cómo trabajo',
      securityTitle: 'Perfiles de práctica',
    },
    switchLang: 'Ver en inglés',
    featuredProjects: 'Proyectos destacados',
    tryDemo: 'Probar demo',
    viewFrontend: 'Ver frontend',
    viewCode: 'Ver código',
    demoCaption: 'Captura de la demo pública',
    showMore: (n: number) => `Ver más proyectos (${n})`,
    showLess: 'Ver menos proyectos',
  },
  en: {
    nav: {
      inicio: 'Home',
      formacion: 'Education',
      proyectos: 'Projects',
      habilidades: 'Skills',
      'sobre-mi': 'About',
      certificados: 'Certificates',
      contacto: 'Contact',
    },
    available: 'Open to opportunities',
    busy: 'Busy',
    greeting: "Hi, I'm",
    viewProjects: 'View projects',
    sections: {
      formacion: 'Education and certificates',
      proyectos: 'Projects',
      'sobre-mi': 'About',
      certificados: 'Certificates',
    },
    degree: 'Systems and Computer Engineering',
    degreeStatus: 'Degree in progress',
    degreeNote: 'My projects combine what I learn in my degree with practice on my own.',
    contactFallback:
      'For now you can see my work on GitHub, where the code for every project lives.',
    viewCertificate: 'View certificate',
    closeLabel: 'Close',
    contactTitle: 'Contact',
    contactText:
      'If you’re looking for someone for an internship or a first web development, backend or systems project, write to me. I can walk you through how I built any of these projects.',
    sendEmail: 'Send email',
    copyEmail: 'Copy email',
    copied: 'Copied!',
    footer: 'Built with Next.js and Tailwind.',
    downloadCv: 'Download CV',
    cvFormat: 'PDF',
    notFound: {
      code: 'Error 404',
      metaTitle: 'Page not found',
      title: 'This page doesn’t exist',
      text: 'The link may be mistyped or the page may have moved. From the home page you can see all my projects.',
      home: 'Back to home',
      projects: 'View projects',
    },
    footerRights: 'All rights reserved.',
    contactHeading: 'Have a project or an internship in mind?',
    lookingFor: 'an internship or a first project in web development, backend or systems',
    location: 'Peru (UTC−5)',
    githubDesc: 'code for all my projects',
    linkedinDesc: 'education and experience',
    backToTop: 'Back to top',
    menuLabel: 'Main',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    skipToContent: 'Skip to main content',
    opensNewTab: 'opens in a new tab',
    tagsLabel: 'Technologies',
    photoOf: 'Photo of',
    footerSocial: 'Social links',
    footerAbout: 'Personal portfolio. I build full web apps and I’m learning application security.',
    footerQuick: 'Quick links',
    footerContact: 'Contact',
    role: {
      prefix: 'I focus on',
      words: ['web development', 'backend', 'systems', 'cybersecurity'],
      summary: 'I focus on web development, backend, systems and cybersecurity.',
    },
    skills: {
      intro: 'The technologies I use in my projects, grouped by area.',
      count: (n: number) => `${n} ${n === 1 ? 'technology' : 'technologies'}`,
    },
    contact: {
      eyebrow: 'Let’s talk',
      localTime: 'Local time',
      lookingFor: 'Looking for',
      location: 'Location',
      channels: 'Where to find me',
      platformDesc: 'writeups and lab notes',
      writeMe: 'Email me',
      seeGithub: 'See my GitHub',
      form: {
        title: 'Send me a message',
        text: 'Tell me what you’re working on and I’ll reply by email.',
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        namePlaceholder: 'Your name',
        emailPlaceholder: 'you@email.com',
        subjectPlaceholder: 'Internship, project, question…',
        messagePlaceholder: 'Write your message',
        required: 'Required',
        send: 'Send message',
        sending: 'Sending…',
        success: 'Thanks! Your message arrived. I’ll reply soon.',
        error: 'It couldn’t be sent. Try again or email me directly.',
        mailtoNote: 'Sending will open your email app with the message ready.',
        errors: {
          name: 'Enter your name.',
          email: 'Enter a valid email.',
          message: 'Write a message of at least 10 characters.',
        },
      },
    },
    about: {
      facts: 'Quick facts',
      factTitle: 'Profile',
      factTitleValue: 'Full stack developer in training',
      factUniversity: 'University',
      factLocation: 'Location',
      factEmail: 'Email',
      statsTitle: 'In numbers',
      journeyTitle: 'Cybersecurity path',
      nowTitle: 'Right now',
      principlesTitle: 'How I work',
      securityTitle: 'Practice profiles',
    },
    switchLang: 'Ver en español',
    featuredProjects: 'Featured projects',
    tryDemo: 'Try the demo',
    viewFrontend: 'View frontend',
    viewCode: 'View code',
    demoCaption: 'Screenshot of the public demo',
    showMore: (n: number) => `See more projects (${n})`,
    showLess: 'See fewer projects',
  },
};

export type Dict = typeof ui.es;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict };
const LangContext = createContext<Ctx>({ lang: 'es', setLang: () => {}, t: ui.es });

function subscribeLang(cb: () => void) {
  window.addEventListener(EVENTS.lang, cb);
  window.addEventListener('storage', cb);
  return () => {
    window.removeEventListener(EVENTS.lang, cb);
    window.removeEventListener('storage', cb);
  };
}
function getLangSnapshot(): Lang {
  const saved = localStorage.getItem(STORAGE_KEYS.lang);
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
    localStorage.setItem(STORAGE_KEYS.lang, l);
    window.dispatchEvent(new Event(EVENTS.lang));
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, t: ui[lang] }}>{children}</LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
