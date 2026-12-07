import { MetadataRoute } from 'next';
import axiosInstance from '@/api/axios';
import { routing } from '@/i18n/routing';
import { SITE_URL, buildAlternates, getLocalizedUrl } from '@/lib/seo';

type SitemapProduct = {
  slug?: string;
  updatedAt?: string;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: 'daily' | 'monthly';
    priority: number;
  }> = [
    { path: '', changeFrequency: 'daily', priority: 1 },
    { path: '/products', changeFrequency: 'daily', priority: 0.9 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: getLocalizedUrl(routing.defaultLocale, route.path),
    lastModified: new Date(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    alternates: {
      languages: buildAlternates(routing.defaultLocale, route.path).languages,
    },
  }));

  try {
    const res = await axiosInstance.get('/products?limit=200', { timeout: 5000 });
    const items = (res.data as { items?: SitemapProduct[] })?.items || [];

    for (const item of items) {
      if (!item.slug) continue;
      const productPath = `/products/${item.slug}`;
      entries.push({
        url: getLocalizedUrl(routing.defaultLocale, productPath),
        lastModified: item.updatedAt ? new Date(item.updatedAt) : new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
        alternates: {
          languages: buildAlternates(routing.defaultLocale, productPath).languages,
        },
      });
    }
  } catch {
  }

  if (entries.length === 0) {
    entries.push({
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    });
  }

  return entries;
}
