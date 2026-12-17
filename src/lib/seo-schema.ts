import { SITE_CONFIG, getCanonicalUrl } from '@/config/site.config';
import { SEO, getOgImageUrl } from '@/config/seo.config';
import { FAQ_ITEMS } from '@/data/faq.data';
import { orgId } from './seo-schema-org';
import { buildPricingOffers } from './seo-schema-offers';

export { buildBreadcrumbListSchema } from './seo-schema-breadcrumbs';
export { buildGraphSchema, serializeJsonLd } from './seo-schema-graph';

export function buildSoftwareApplicationSchema() {
  const url = getCanonicalUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${url}/#softwareapplication`,
    name: SITE_CONFIG.name,
    applicationCategory: 'SportsApplication',
    applicationSubCategory: 'Sports Analytics',
    operatingSystem: 'All',
    inLanguage: 'pt-BR',
    description: SEO.description,
    url,
    image: getOgImageUrl(url),
    publisher: { '@id': orgId() },
    featureList: [...SEO.featureList],
    audience: SEO.audiences.map((audienceType) => ({ '@type': 'Audience', audienceType })),
    offers: buildPricingOffers(),
  };
}

/** Nó WebSite canônico amarrado à Organization via @id. */
export function buildWebSiteSchema() {
  const url = getCanonicalUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${url}/#website`,
    name: SITE_CONFIG.name,
    url,
    inLanguage: 'pt-BR',
    description: SEO.description,
    publisher: { '@id': orgId() },
  };
}

export function buildFaqPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'pt-BR',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
