import type { TypeAboutPrinciple } from '../type';

const principles: TypeAboutPrinciple[] = [
  {
    title: { es: 'Entender antes de construir', en: 'Understand before building' },
    text: {
      es: 'Primero averiguo qué problema resuelvo y qué datos entran y salen.',
      en: 'First I figure out what problem I’m solving and what data goes in and out.',
    },
  },
  {
    title: { es: 'Explicar lo que hago', en: 'Explain what I do' },
    text: {
      es: 'Separo las piezas para que cualquiera pueda seguir cómo funciona el proyecto.',
      en: 'I split the pieces so anyone can follow how the project works.',
    },
  },
  {
    title: { es: 'Documentar para recordar', en: 'Document to remember' },
    text: {
      es: 'Escribo writeups y notas: ordenar lo aprendido es parte del trabajo.',
      en: 'I write writeups and notes: organizing what I learn is part of the work.',
    },
  },
];

export function serviceAboutPrincipleList() {
  return principles;
}
