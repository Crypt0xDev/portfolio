import { SITE_URL } from '@/config/constants';
import { serviceProfileGet } from '@/app/modules/profile/services';
import { serviceProjectList } from '@/app/modules/project/services';
import { serviceSkillGroupList } from '@/app/modules/skill/services';

const profile = serviceProfileGet();

export const SEO_TITLE = `${profile.name} | Desarrollador full stack en formación · React, Next.js, Laravel y FastAPI`;
export const SEO_DESCRIPTION =
  'Portafolio de Alexis Gonzales, estudiante de Ingeniería de Sistemas e Informática en la UNSM (Perú). Proyectos full stack con React, Next.js, Laravel y FastAPI, IA y ciberseguridad, con demos públicas y código abierto.';
export const SEO_KEYWORDS = [
  'Alexis',
  'Crypt0xDev',
  'portafolio',
  'desarrollador web',
  'desarrollador full stack',
  'backend',
  'Laravel',
  'ciberseguridad',
  'Alexis Gonzales',
  'React',
  'Next.js',
  'TypeScript',
  'FastAPI',
  'UNSM',
  'Ingeniería de Sistemas',
  'Perú',
  'prácticas',
];

function absolute(path: string) {
  return SITE_URL ? `${SITE_URL}${path}` : path;
}

export function seoJsonLd() {
  const personId = absolute('/#person');
  const sameAs = [profile.links.github, profile.links.linkedin].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': absolute('/#website'),
        url: absolute('/'),
        name: `${profile.name} · Portafolio`,
        inLanguage: ['es', 'en'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': absolute('/#profile'),
        url: absolute('/'),
        name: SEO_TITLE,
        description: SEO_DESCRIPTION,
        inLanguage: 'es',
        isPartOf: { '@id': absolute('/#website') },
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.name,
        alternateName: 'Crypt0xDev',
        url: absolute('/'),
        image: absolute('/me.jpg'),
        jobTitle: profile.role.es,
        description: profile.headline.es,
        email: profile.email ? `mailto:${profile.email}` : undefined,
        address: { '@type': 'PostalAddress', addressCountry: 'PE' },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Universidad Nacional de San Martín',
          sameAs: 'https://unsm.edu.pe',
        },
        knowsLanguage: ['es', 'en'],
        knowsAbout: serviceSkillGroupList().flatMap((g) => g.items.map((s) => s.name)),
        sameAs,
        subjectOf: serviceProjectList()
          .filter((p) => p.href)
          .map((p) => ({
            '@type': 'SoftwareSourceCode',
            name: p.title,
            description: p.description.es,
            codeRepository: p.href,
            programmingLanguage: p.tags,
            ...(p.demo ? { url: p.demo } : {}),
          })),
      },
    ],
  };
}

export function seoJsonLdScript() {
  return JSON.stringify(seoJsonLd()).replace(/</g, '\\u003c');
}
