import type { TypeEducationCertificate } from '../type';

const certificates: TypeEducationCertificate[] = [
  {
    name: 'Programación Web con Laravel 10',
    issuer: 'CTI · UNSM',
    status: 'obtenido',
    year: '2026',
    image: '/certificates/laravel-10.jpg',
    thumb: '/certificates/laravel-10-thumb.jpg',
    period: { es: 'Julio – agosto 2026 · 80 horas', en: 'July – August 2026 · 80 hours' },
    description: {
      es: 'Taller de 80 horas sobre desarrollo web con Laravel 10 en el CTI de la UNSM, de julio a agosto de 2026.',
      en: '80-hour workshop on web development with Laravel 10 at the CTI of UNSM, from July to August 2026.',
    },
  },
];

export function serviceEducationCertificateList(status?: TypeEducationCertificate['status']) {
  return certificates
    .filter((c) => !status || c.status === status)
    .sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));
}
