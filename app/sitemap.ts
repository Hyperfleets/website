import type { MetadataRoute } from 'next'
import { agents } from '@/components/marketing/agents'

const SITE_URL = 'https://hyperfleets.ai'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...['/products', ...agents.map(({ slug }) => `/products/${slug}`)].map((path) => ({
      url: SITE_URL + path,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
