import { PROFILE, SITE_URL, absoluteUrl } from '@/content/profile'
import { PUBLISHED_POSTS } from '@/content/writing'

export const dynamic = 'force-static'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

/** RSS 2.0 feed of published articles — lets readers and aggregators subscribe. */
export function GET() {
  const posts = [...PUBLISHED_POSTS].sort((a, b) => b.published.localeCompare(a.published))
  const items = posts
    .map((p) => {
      const url = absoluteUrl(`/writing/${p.slug}`)
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.published).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n')}
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${PROFILE.name} — Engineering notes`)}</title>
    <link>${SITE_URL}/writing</link>
    <atom:link href="${absoluteUrl('/feed.xml')}" rel="self" type="application/rss+xml" />
    <description>${esc('In-depth articles on React, Next.js, AG Grid, FastAPI and web performance by Satwik Kanhere.')}</description>
    <language>en-in</language>
    <lastBuildDate>${new Date(posts[0]?.updated ?? Date.now()).toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
