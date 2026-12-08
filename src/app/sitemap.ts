import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/config/constants';
import { serviceProjectList } from './modules/project/services';

const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) return [];

  const screenshots = serviceProjectList()
    .map((p) => p.screenshot)
    .filter((src): src is string => Boolean(src));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      images: [`${SITE_URL}/me.jpg`, ...screenshots.map((src) => `${SITE_URL}${src}`)],
    },
  ];
}
