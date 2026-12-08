// La URL canónica se configura al compilar el despliegue público.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, '') || undefined;
