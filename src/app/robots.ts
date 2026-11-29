import type { MetadataRoute } from 'next'
import { SITE_URL, absoluteUrl } from '@/content/profile'

export const dynamic = 'force-static'

/** Everything is public; search engines and AI answer engines are all welcome. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: new URL(SITE_URL).host,
  }
}
