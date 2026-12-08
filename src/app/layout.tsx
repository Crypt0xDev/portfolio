import { GOOGLE_SITE_VERIFICATION, SITE_URL, THEME_COLORS } from '@/config/constants';
import { LangProvider } from '@/lib/i18n';
import { SEO_DESCRIPTION, SEO_KEYWORDS, SEO_TITLE, seoJsonLdScript } from '@/lib/seo';
import { themeScript } from '@/lib/themeScript';
import { serviceProfileGet } from './modules/profile/services';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});

const profile = serviceProfileGet();

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: { default: SEO_TITLE, template: `%s | ${profile.name}` },
  description: SEO_DESCRIPTION,
  applicationName: `${profile.name} · Portafolio`,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  publisher: profile.name,
  keywords: SEO_KEYWORDS,
  category: 'technology',
  alternates: { canonical: '/' },
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  verification: GOOGLE_SITE_VERIFICATION ? { google: GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: {
    type: 'profile',
    url: '/',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    siteName: `${profile.name} · Portafolio`,
    locale: 'es_PE',
    alternateLocale: ['en_US'],
    firstName: profile.name,
    username: 'Crypt0xDev',
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
};

export const viewport: Viewport = {
  colorScheme: 'dark light',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: THEME_COLORS.dark },
    { media: '(prefers-color-scheme: light)', color: THEME_COLORS.light },
  ],
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="es"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: seoJsonLdScript() }}
        />
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
