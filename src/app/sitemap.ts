import { MetadataRoute } from 'next';
import { SERVICES } from '@/data/services';
import { CASE_STUDIES } from '@/data/case-studies';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://cbdigitalsolutions.com';

  const staticPages = [
    '',
    '/services',
    '/projects',
    '/hire-developers',
    '/project-estimation',
    '/about',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.85,
  }));

  const servicePages = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const projectPages = CASE_STUDIES.map((c) => ({
    url: `${baseUrl}/projects/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticPages, ...servicePages, ...projectPages];
}
