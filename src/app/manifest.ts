import type { MetadataRoute } from 'next';
import { THEME_COLORS } from '@/config/constants';
import { SEO_DESCRIPTION } from '@/lib/seo';
import { serviceProfileGet } from './modules/profile/services';

export default function manifest(): MetadataRoute.Manifest {
  const profile = serviceProfileGet();

  return {
    name: `${profile.name} · Portafolio`,
    short_name: profile.name,
    description: SEO_DESCRIPTION,
    lang: 'es',
    start_url: '/',
    display: 'standalone',
    background_color: THEME_COLORS.dark,
    theme_color: THEME_COLORS.dark,
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
