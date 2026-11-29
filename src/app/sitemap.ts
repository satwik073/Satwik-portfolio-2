import type { MetadataRoute } from 'next'
import { PROFILE, absoluteUrl } from '@/content/profile'
import { WORK } from '@/content/work'

export const dynamic = 'force-static'

/** Every indexable URL, generated from the same content the pages render. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' = 'monthly') => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  })

  return [
    { ...page('/', 1, 'weekly'), images: [absoluteUrl(PROFILE.photo)] },
    page('/about', 0.9),
    page('/work', 0.9, 'weekly'),
    ...WORK.map((w) => page(`/work/${w.slug}`, 0.8)),
    page('/resume', 0.8),
    page('/contact', 0.7),
    page(PROFILE.resumePdf, 0.5),
  ]
}
