import { GITHUB_URL } from '@/config/constants';
import type { TypeAboutTimelineItem } from '../type';

const timeline: TypeAboutTimelineItem[] = [
  {
    tag: 'Linux',
    title: { es: 'Entorno de trabajo en Kali Linux', en: 'Kali Linux work environment' },
    text: {
      es: 'Configuré un entorno con BSPWM inspirado en el de S4vitar para practicar con mis propias herramientas.',
      en: 'I set up a BSPWM environment inspired by S4vitar’s to practice with my own tooling.',
    },
    link: { href: GITHUB_URL, label: { es: 'Ver en GitHub', en: 'View on GitHub' } },
  },
  {
    tag: 'Wi-Fi',
    title: { es: 'WirelessPen', en: 'WirelessPen' },
    text: {
      es: 'Herramienta propia para auditar redes inalámbricas en laboratorio, escrita para entender cada paso.',
      en: 'My own tool for auditing wireless networks in a lab, written to understand each step.',
    },
    link: { href: GITHUB_URL, label: { es: 'Ver en GitHub', en: 'View on GitHub' } },
  },
  {
    tag: 'Writeups',
    title: { es: 'Writeups de HackTheBox y TryHackMe', en: 'HackTheBox and TryHackMe writeups' },
    text: {
      es: 'Documento las máquinas que resuelvo en Crypt0xDev Platform, en español e inglés.',
      en: 'I document the machines I solve on Crypt0xDev Platform, in Spanish and English.',
    },
    link: { href: 'https://crypt0xdev.vercel.app', label: { es: 'Ver writeups', en: 'Read the writeups' } },
  },
];

export function serviceAboutTimelineList() {
  return timeline;
}
