function readEnv(value: string | undefined) {
  return value?.trim() || '';
}

/** Dominio público. Si no se define, en Vercel se usa el dominio de producción del proyecto (solo en el servidor). */
const vercelUrl = readEnv(process.env.VERCEL_PROJECT_PRODUCTION_URL);
export const SITE_URL =
  (readEnv(process.env.NEXT_PUBLIC_SITE_URL) || (vercelUrl ? `https://${vercelUrl}` : '')).replace(/\/+$/, '') ||
  undefined;
export const CONTACT_EMAIL = readEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || 'alexisgonzalesperezuniversidad@gmail.com';
export const LINKEDIN_URL = readEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL);
export const GITHUB_URL = 'https://github.com/Crypt0xDev';
export const CV_URL = readEnv(process.env.NEXT_PUBLIC_CV_URL) || '/cv.pdf';
export const FORMSPREE_URL = readEnv(process.env.NEXT_PUBLIC_FORMSPREE_URL);
export const GOOGLE_SITE_VERIFICATION = readEnv(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION);

export const THEME_COLORS = {
  dark: '#07080c',
  light: '#f6f6fa',
} as const;

export const STORAGE_KEYS = {
  theme: 'theme',
  lang: 'lang',
} as const;

export const EVENTS = {
  theme: 'themechange',
  lang: 'langchange',
} as const;

export const COPY_FEEDBACK_MS = 2000;

export const SECTION_IDS = [
  'inicio',
  'proyectos',
  'habilidades',
  'formacion',
  'sobre-mi',
  'contacto',
] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const LEGACY_ANCHORS: Record<string, SectionId> = {
  experiencia: 'formacion',
};
