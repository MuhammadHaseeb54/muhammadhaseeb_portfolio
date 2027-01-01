import type { MetadataRoute } from 'next';
import { PROJECTS } from '@/data/portfolio';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://muhammadhaseeb.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ['', '/about', '/projects', '/skills', '/experience', '/education', '/contact'].map(
    (route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    })
  );

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
