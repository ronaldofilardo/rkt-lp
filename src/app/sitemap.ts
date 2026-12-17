import type { MetadataRoute } from 'next';
import { getCanonicalUrl } from '@/config/site.config';
import { CONTENT_LAST_UPDATED } from '@/data/content/page.types';
import { SITE_PAGES } from '@/data/content/pages.data';
import { getAllArticles } from '@/lib/articles';
import { getAllKnowledgeDocs } from '@/lib/knowledge';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getCanonicalUrl();
  const staticLastModified = new Date(`${CONTENT_LAST_UPDATED}T12:00:00.000Z`);

  const articles = getAllArticles().map((a) => ({
    url: `${base}/artigos/${a.slug}`,
    lastModified: a.mtime,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));
  const knowledge = getAllKnowledgeDocs().map((k) => ({
    url: `${base}/conhecimento/${k.slug}`,
    lastModified: k.mtime,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    { url: base, lastModified: staticLastModified, changeFrequency: 'monthly', priority: 1 },
    ...SITE_PAGES.map((page) => ({
      url: `${base}${page.path}`,
      lastModified: staticLastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...articles,
    ...knowledge,
  ];
}
