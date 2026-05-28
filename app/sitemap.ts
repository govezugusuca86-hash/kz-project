import { MetadataRoute } from 'next';
import { getAllProducts, getCategories } from '@/lib/catalog';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gpsstore.kz';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/catalog',
    '/about',
    '/delivery',
    '/warranty',
    '/contacts',
    '/privacy',
    '/offer',
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1.0 : 0.7,
  }));

  const categoryPages = getCategories().map((c) => ({
    url: `${BASE_URL}/catalog/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }));

  const productPages = getAllProducts().map((p) => ({
    url: `${BASE_URL}/product/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}
