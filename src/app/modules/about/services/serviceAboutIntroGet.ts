import type { TypeAboutIntro } from '../type';

const intro: TypeAboutIntro = {
  quote: {
    es: 'Me gusta entender cómo funciona algo y poder explicárselo a otra persona.',
    en: 'I like understanding how something works well enough to explain it to someone else.',
  },
  paragraphs: {
    es: [
      'Por eso dividí **Fraud Detector** en tres repositorios: el frontend, la API y el entrenamiento del modelo. Así puedo mostrar qué datos entran, qué devuelve el modelo y cómo lo presenta el panel.',
      'En **Crypt0xDev Platform** publico mis writeups y notas de laboratorio de seguridad, en español e inglés. Escribirlos me obliga a ordenar lo que aprendo.',
    ],
    en: [
      'That’s why I split **Fraud Detector** into three repositories: the frontend, the API and the model training. That way I can show what data goes in, what the model returns and how the dashboard presents it.',
      'On **Crypt0xDev Platform** I publish my security writeups and lab notes in Spanish and English. Writing them forces me to organize what I learn.',
    ],
  },
  now: {
    es: ['Estudio seguridad de aplicaciones web.', 'Busco prácticas o un primer proyecto donde aportar en frontend, backend o sistemas.'],
    en: ['Studying web application security.', 'Looking for an internship or a first project where I can contribute on frontend, backend or systems.'],
  },
};

export function serviceAboutIntroGet() {
  return intro;
}
