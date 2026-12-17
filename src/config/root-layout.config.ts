import type { Viewport } from 'next';
import { SEO } from './seo.config';
import { SITE_CONFIG, getCanonicalUrl } from './site.config';

export const ROOT_VIEWPORT: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0F1D' },
    { media: '(prefers-color-scheme: light)', color: '#F1F5F9' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const SEO_IMAGE = {
  url: SEO.ogImage.path,
  width: SEO.ogImage.width,
  height: SEO.ogImage.height,
  alt: SEO.ogImage.alt,
};

export const ROOT_OPEN_GRAPH_BASE = {
  title: SITE_CONFIG.seoTitle,
  description: SITE_CONFIG.description,
  url: getCanonicalUrl(),
  siteName: SITE_CONFIG.name,
  locale: 'pt_BR',
  type: 'website',
} as const;

export const ROOT_TWITTER_BASE = {
  card: 'summary_large_image',
  title: SITE_CONFIG.seoTitle,
  description: SITE_CONFIG.description,
} as const;

export const ROOT_APPLE_WEB_APP = {
  title: 'RKT',
  statusBarStyle: 'default',
  capable: true,
} as const;

export const ROOT_ROBOTS = {
  index: true,
  follow: true,
} as const;
