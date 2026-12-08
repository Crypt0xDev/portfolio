import type { TypeAboutSecurityProfile } from '../type';

const profiles: TypeAboutSecurityProfile[] = [
  {
    platform: 'HackTheBox',
    detail: {
      es: 'Practico con máquinas y retos de pentesting.',
      en: 'I practice with pentesting machines and challenges.',
    },
    href: 'https://app.hackthebox.com',
  },
  {
    platform: 'Hack4u',
    detail: {
      es: 'Formación en hacking ético y seguridad ofensiva.',
      en: 'Ethical hacking and offensive security training.',
    },
    href: 'https://hack4u.io',
  },
];

export function serviceAboutSecurityProfileList() {
  return profiles;
}
