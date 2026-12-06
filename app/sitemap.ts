import type { MetadataRoute } from 'next'
import { getProjects, getServices } from '@/lib/cms'
import { siteConfig } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, projects] = await Promise.all([getServices(), getProjects()])
  const base = siteConfig.url
  return [
    { url: base, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/uslugi`, changeFrequency: 'monthly', priority: 0.9 },
    ...services.map((s) => ({ url: `${base}/uslugi/${s.slug}`, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: `${base}/proekty`, changeFrequency: 'weekly', priority: 0.8 },
    ...projects
      .filter((p) => !p.data.isDemo)
      .map((p) => ({ url: `${base}/proekty/${p.slug}`, changeFrequency: 'yearly' as const, priority: 0.6 })),
    { url: `${base}/o-studii`, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/kontakty`, changeFrequency: 'yearly', priority: 0.7 },
  ]
}
