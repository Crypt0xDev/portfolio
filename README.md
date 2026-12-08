<div align="center">

# Portafolio de Alexis

Portafolio bilingüe de desarrollo full stack: proyectos, habilidades, formación y lo que estoy aprendiendo.

<a href="https://github.com/Crypt0xDev">GitHub</a> ·
<a href="https://frontend-fraud-detector.vercel.app">Ver proyecto destacado</a>

<a href="https://frontend-fraud-detector.vercel.app">
  <img src="./public/projects/fraud-detector-demo.jpg" alt="Vista previa del proyecto Fraud Detector" width="760">
</a>

</div>

## Explora

Español e inglés · Tema claro y oscuro · Diseño adaptable · Formulario de contacto · CV descargable · Animaciones sutiles · Accesible con teclado, lector de pantalla y movimiento reducido.

## Ejecuta localmente

```bash
npm install
npm run dev
```

Abre [localhost:3000](http://localhost:3000).

Antes de publicar, comprueba que todo pasa:

```bash
npm run typecheck
npm run lint
npm run build
```

## Personaliza

- Perfil y enlaces: `src/app/modules/profile/services/serviceProfileGet.ts`
- Proyectos: `src/app/modules/project/services/serviceProjectList.ts`
- Certificados: `src/app/modules/education/services/serviceEducationCertificateList.ts`
- Sobre mí: `src/app/modules/about/services/`
- Habilidades: `src/app/modules/skill/services/serviceSkillGroupList.ts`
- CV: reemplaza `public/cv.pdf`
- Textos en español e inglés: `src/lib/i18n.tsx`
- Imágenes: `public/`

## Variables de entorno

Copia `.env.example` a `.env.local`. Todas son opcionales:

| Variable | Para qué sirve | Si está vacía |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Dominio público (sitemap, robots, Open Graph) | En Vercel usa el dominio de producción del proyecto |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Correo de contacto | Usa el correo por defecto de `src/config/constants.ts` |
| `NEXT_PUBLIC_CV_URL` | Ruta o enlace del CV | Usa `/cv.pdf` |
| `NEXT_PUBLIC_FORMSPREE_URL` | Formulario de [Formspree](https://formspree.io) que recibe los mensajes | El formulario abre la app de correo del visitante |
| `NEXT_PUBLIC_LINKEDIN_URL` | Perfil de LinkedIn | El ícono enlaza a linkedin.com y Contacto no lo muestra |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Verificación de Google Search Console | No se añade |

Reinicia el servidor después de editarlas.

## Despliega en Vercel

1. Importa el repositorio en [vercel.com/new](https://vercel.com/new); detecta Next.js solo.
2. En *Settings → Environment Variables* añade las variables que quieras usar (al menos `NEXT_PUBLIC_FORMSPREE_URL` y `NEXT_PUBLIC_LINKEDIN_URL`).
3. Si usas un dominio propio, ponlo en `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://tudominio.com`).

## Hecho con

Next.js · React · TypeScript · Tailwind CSS · Motion · Lucide
