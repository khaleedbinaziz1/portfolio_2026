import { MetadataRoute } from 'next';
import { personalInfo } from '@/data/personal';
import { projects } from '@/data/projects';
import { appPages } from '@/data/appPages';
import { resources } from '@/data/resources';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = personalInfo.siteUrl;

  // Get all case study routes
  const caseStudies = projects
    .filter(project => project.caseStudy)
    .map(project => ({
      url: `${baseUrl}${project.caseStudy}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
      alternates: { languages: { en: baseUrl, de: `${baseUrl}/de` } },
    },
    {
      url: `${baseUrl}/omnilevel/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    { url: `${baseUrl}/de`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/hire`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    ...Object.keys(appPages).map((id) => ({ url: `${baseUrl}/apps/${id}`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.95 })),
    ...resources.map((r) => ({ url: `${baseUrl}/resources/${r.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 })),
    ...caseStudies,
  ];
}
