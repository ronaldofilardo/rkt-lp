import type { Metadata, Viewport } from 'next';
import { Archivo, Barlow, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG, TITLE_SUFFIX, getCanonicalUrl } from '@/config/site.config';
import {
  ROOT_APPLE_WEB_APP,
  ROOT_OPEN_GRAPH_BASE,
  ROOT_ROBOTS,
  ROOT_TWITTER_BASE,
  ROOT_VIEWPORT,
  SEO_IMAGE,
} from '@/config/root-layout.config';
import { buildOrganizationSchema } from '@/lib/seo-schema-pages';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import { ScrollProgressBar } from '@/components/layout/ScrollProgressBar';
import {
  buildGraphSchema,
  buildSoftwareApplicationSchema,
  serializeJsonLd,
} from '@/lib/seo-schema';

export const viewport: Viewport = ROOT_VIEWPORT;

const archivo = Archivo({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-display', display: 'swap' });
const barlow = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(getCanonicalUrl()),
  title: {
    default: SITE_CONFIG.seoTitle,
    template: `%s${TITLE_SUFFIX}`,
  },
  applicationName: 'RKT',
  appleWebApp: ROOT_APPLE_WEB_APP,
  description: SITE_CONFIG.description,
  alternates: { canonical: '/' },
  openGraph: {
    ...ROOT_OPEN_GRAPH_BASE,
    images: [SEO_IMAGE],
  },
  twitter: {
    ...ROOT_TWITTER_BASE,
    images: [SEO_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/brand/icon-48.png', sizes: '48x48', type: 'image/png' },
      { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: { url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  },
  robots: ROOT_ROBOTS,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`scroll-smooth ${archivo.variable} ${barlow.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              buildGraphSchema([buildSoftwareApplicationSchema(), buildOrganizationSchema()]),
            ),
          }}
        />
      </head>
      <body className="min-h-dvh bg-telemetry-base text-telemetry-text-primary antialiased selection:bg-telemetry-volt selection:text-black">
        <ScrollProgressBar />
        {children}
      </body>
    </html>
  );
}

