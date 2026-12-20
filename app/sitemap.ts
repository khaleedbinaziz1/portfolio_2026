import { MetadataRoute } from 'next';
import { personalInfo } from '@/data/personal';
import { appPages } from '@/data/appPages';
import { guides } from '@/data/guides';

/** Only pages that should rank. No lastModified: a date that changes on every build tells search engines nothing. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = personalInfo.siteUrl;
  const languages = { en: base, de: `${base}/de` };
  return [
    { url: base, alternates: { languages } },
    { url: `${base}/de`, alternates: { languages } },
    ...Object.keys(appPages).map((id) => ({ url: `${base}/apps/${id}` })),
    { url: `${base}/pricing` },
    { url: `${base}/guides` },
    ...guides.map((g) => ({ url: `${base}/guides/${g.slug}` })),
    { url: `${base}/about` },
    { url: `${base}/privacy` },
  ];
}
