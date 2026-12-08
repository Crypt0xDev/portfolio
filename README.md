# Portafolio de Alexis

Portafolio bilingüe de desarrollo web. Los proyectos y sus enlaces se editan en `src/data/content.ts`.

## Contacto y dominio

En la raíz del proyecto, crea `.env.local` y copia estas líneas. Reemplaza cada ejemplo por el dato que quieras publicar. Las líneas que empiezan con `#` son comentarios. Quita el `#` únicamente de las que hayas completado.

```dotenv
# NEXT_PUBLIC_CONTACT_EMAIL=alexis@example.com
# NEXT_PUBLIC_LINKEDIN_URL=https://www.linkedin.com/in/tu-perfil
# NEXT_PUBLIC_SITE_URL=https://portafolio.example.com
```

Reinicia `npm run dev` para ver los cambios. Para publicar, define las mismas variables en el alojamiento antes de ejecutar `npm run build`. Mientras falten el correo y LinkedIn, se muestra el perfil público de GitHub. El dominio alimenta la URL canónica y el mapa del sitio.
