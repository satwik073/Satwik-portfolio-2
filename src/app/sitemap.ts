import type { MetadataRoute } from 'next'
import { CONTENT_DATES, PROFILE, absoluteUrl } from '@/content/profile'
import { WORK } from '@/content/work'
import { PUBLISHED_POSTS } from '@/content/writing'
import { TOPIC_HUBS } from '@/content/writing-utils'
import { ROLES } from '@/content/roles'

export const dynamic = 'force-static'

/** Every indexable URL, generated from the same content the pages render. */
export default function sitemap(): MetadataRoute.Sitemap {
  // Real content date, not build time — a lastmod that changes on every deploy is ignored by Google.
  const now = new Date(CONTENT_DATES.updated)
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
    ...WORK.map((w) => ({ ...page(`/work/${w.slug}`, 0.8), images: [absoluteUrl(`/work/${w.slug}/opengraph-image`)] })),
    // Writing: published articles only (drafts are never listed)
    ...(PUBLISHED_POSTS.length ? [page('/writing', 0.8, 'weekly')] : []),
    ...PUBLISHED_POSTS.map((p) => ({
      url: absoluteUrl(`/writing/${p.slug}`),
      lastModified: new Date(p.updated),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      images: [absoluteUrl(`/writing/${p.slug}/opengraph-image`)],
    })),
    // Topic hubs (only curated topics with 3+ articles)
    ...TOPIC_HUBS.map((h) => page(`/writing/topic/${h.slug}`, 0.7, 'weekly')),
    page('/resume', 0.8),
    page('/hire', 0.9),
    ...ROLES.map((r) => page(`/hire/${r.slug}`, 0.8)),
    page('/contact', 0.7),
    page(PROFILE.resumePdf, 0.5),
  ]
}
