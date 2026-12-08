import { CONTACT_EMAIL, CV_URL, GITHUB_URL, LINKEDIN_URL } from '@/config/constants';
import type { TypeProfile } from '../type';

const profile: TypeProfile = {
  name: 'Alexis',
  role: {
    es: 'Desarrollador full stack en formación',
    en: 'Full stack developer in training',
  },
  school: {
    es: 'Ingeniería de Sistemas e Informática · UNSM, Perú',
    en: 'Systems and Computer Engineering · UNSM, Peru',
  },
  headline: {
    es: 'Estudio Ingeniería de Sistemas e Informática en la Universidad Nacional de San Martín, en Perú.',
    en: 'I study Systems and Computer Engineering at Universidad Nacional de San Martín in Peru.',
  },
  intro: {
    es: 'Desarrollo aplicaciones web completas, del frontend con React y TypeScript al backend con FastAPI y Laravel; la que más me gusta explicar es Fraud Detector, un panel que muestra por qué una transacción parece fraude.',
    en: 'I build full web apps, from the frontend with React and TypeScript to the backend with FastAPI and Laravel. The one I most enjoy explaining is Fraud Detector, a dashboard that shows why a transaction looks like fraud.',
  },
  available: true,
  email: CONTACT_EMAIL,
  links: {
    github: GITHUB_URL,
    linkedin: LINKEDIN_URL,
  },
  cv: CV_URL,
};

export function serviceProfileGet() {
  return profile;
}
