import { PROFILE, SITE_URL, absoluteUrl } from '@/content/profile'
import { PUBLISHED_POSTS, type Post } from '@/content/writing'

export const dynamic = 'force-static'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

/**
 * Full article as HTML, so readers and platforms that import RSS (dev.to,
 * Hashnode, Medium) get the whole post, with a link back to the original.
 */
function articleHtml(p: Post) {
  const url = absoluteUrl(`/writing/${p.slug}`)
  const body = p.body
    .map((b) => {
      switch (b.type) {
        case 'p':
          return `<p>${esc(b.text)}</p>`
        case 'h2':
          return `<h2 id="${b.id}">${esc(b.text)}</h2>`
        case 'h3':
          return `<h3>${esc(b.text)}</h3>`
        case 'ul':
          return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
        case 'code':
          return `<pre><code class="language-${b.lang}">${esc(b.code)}</code></pre>`
        case 'note':
          return `<blockquote><p>${esc(b.text)}</p></blockquote>`
      }
    })
    .join('\n')
  return `${body}\n<p><em>Originally published at <a href="${url}">${url}</a> by ${esc(PROFILE.name)}.</em></p>`
}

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
      <dc:creator>${esc(PROFILE.name)}</dc:creator>
      <content:encoded><![CDATA[${articleHtml(p).replaceAll(']]>', ']]]]><![CDATA[>')}]]></content:encoded>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join('\n')}
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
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
