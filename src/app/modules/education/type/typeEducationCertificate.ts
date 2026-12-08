import type { Localized } from '@/lib/i18n';

export type TypeEducationCertificate = {
  name: string;
  issuer: string;
  status: 'obtenido' | 'en curso';
  year?: string;
  image?: string;
  thumb?: string;
  description?: Localized<string>;
  period?: Localized<string>;
};
