/**
 * Third batch — practical tutorials, several drawn from techniques used to
 * build this very site (SEO, structured data, OG images, theming, IndexNow).
 */
import type { Post } from './writing'

const D = '2026-12-08'

export const BATCH_3: Post[] = [
  // ───────────────────────── Next.js SEO checklist ─────────────────────────
  {
    slug: 'nextjs-app-router-seo-checklist',
    title: 'Next.js App Router SEO checklist: metadata, canonicals, sitemaps and more',
    seoTitle: 'Next.js App Router SEO Checklist (Metadata API)',
    description:
      'A practical SEO checklist for the Next.js App Router: the Metadata API, unique titles, canonical URLs, sitemap.ts, robots.ts and static rendering.',
    published: D,
    updated: D,
    tags: ['Next.js', 'SEO', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'This portfolio scores 100 for SEO on PageSpeed and every page passes Google’s Rich Results Test. Almost all of it comes from built-in Next.js App Router features used consistently. This is the checklist I follow.',
      },
      { type: 'h2', id: 'metadata', text: '1. One helper for every page’s metadata' },
      {
        type: 'p',
        text: 'Duplicate titles and descriptions are the most common reason a site only ranks for its homepage. A small helper makes “unique per page” the default instead of something to remember.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import type { Metadata } from 'next'

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = new URL(path, 'https://example.com').toString()
  return {
    title,                                   // under ~60 characters
    description,                             // under ~155 characters
    alternates: { canonical: url },          // one canonical URL per page
    openGraph: { type: 'website', url, title, description },
    twitter: { card: 'summary_large_image', title, description },
  }
}

// app/about/page.tsx
export const metadata = pageMetadata({ title: 'About Jane Doe', description: '…', path: '/about' })`,
      },
      { type: 'h2', id: 'root', text: '2. Set the basics once in the root layout' },
      {
        type: 'ul',
        items: [
          'metadataBase, so relative image and canonical URLs become absolute.',
          'A title template (for example “%s · Jane Doe”) for normal pages — and title.absolute where the template would push keywords out of view, such as blog posts.',
          'lang on <html> and a Search Console verification code.',
        ],
      },
      { type: 'h2', id: 'dynamic', text: '3. generateMetadata for dynamic routes' },
      {
        type: 'code',
        lang: 'ts',
        code: `export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  if (!post) return {}
  return pageMetadata({ title: post.seoTitle, description: post.description, path: \`/blog/\${post.slug}\` })
}`,
      },
      { type: 'h2', id: 'sitemap', text: '4. sitemap.ts with real dates' },
      {
        type: 'p',
        text: 'Generate the sitemap from the same content your pages render, so it can never miss a page. Use real modified dates: a lastModified that changes on every build tells Google nothing and tends to be ignored.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// app/sitemap.ts
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://example.com', lastModified: new Date('2026-12-01'), priority: 1 },
    ...POSTS.map((p) => ({ url: \`https://example.com/blog/\${p.slug}\`, lastModified: new Date(p.updated) })),
  ]
}`,
      },
      { type: 'h2', id: 'robots', text: '5. robots.ts that points to the sitemap' },
      {
        type: 'code',
        lang: 'ts',
        code: `// app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: '*', allow: '/' }], sitemap: 'https://example.com/sitemap.xml' }
}`,
      },
      { type: 'h2', id: 'static', text: '6. Render statically and keep content in the HTML' },
      {
        type: 'p',
        text: 'Pre-render pages (generateStaticParams for dynamic routes) so crawlers get complete HTML instantly. Avoid hiding main content behind client-only rendering or animations that start invisible.',
      },
      { type: 'h2', id: 'checklist', text: 'The short version' },
      {
        type: 'ul',
        items: [
          'Unique title and description on every page, within length limits.',
          'One canonical URL per page, and redirects from old URLs.',
          'One h1 per page that says what the page is about.',
          'sitemap.ts and robots.ts generated from your content.',
          'Structured data (JSON-LD) and Open Graph images — covered in separate guides.',
        ],
      },
    ],
  },

  // ───────────────────────── JSON-LD in Next.js ─────────────────────────
  {
    slug: 'json-ld-structured-data-nextjs',
    title: 'JSON-LD structured data in Next.js: Person, Article, FAQ and breadcrumbs',
    seoTitle: 'JSON-LD Structured Data in Next.js (App Router)',
    description:
      'Add JSON-LD structured data to a Next.js App Router site: a server-rendered script, an @graph with linked @ids, and validating it with Google.',
    published: D,
    updated: D,
    tags: ['Next.js', 'SEO', 'Structured data'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Structured data tells search engines what a page is about in a form they can parse: who you are, what an article is, where a page sits in your site. Here is how this site does it in the Next.js App Router, validated with Google’s Rich Results Test.',
      },
      { type: 'h2', id: 'server', text: 'Render it on the server, in the HTML' },
      {
        type: 'p',
        text: 'Use a plain <script type="application/ld+json"> in a Server Component. Loading JSON-LD with next/script and a lazy strategy injects it after the page loads, so some crawlers never see it.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type='application/ld+json'
      // Escape "<" so a value can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\\\u003c') }}
    />
  )
}`,
      },
      { type: 'h2', id: 'graph', text: 'Use one @graph and link nodes by @id' },
      {
        type: 'p',
        text: 'Instead of repeating your details on every page, describe the Person once with a stable @id, and have other nodes refer to it. Search engines then understand that the author of every article is the same entity.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `const SITE = 'https://example.com'
const person = {
  '@type': 'Person',
  '@id': \`\${SITE}/#person\`,
  name: 'Jane Doe',
  jobTitle: 'Software Engineer',
  url: SITE,
  sameAs: ['https://www.linkedin.com/in/janedoe', 'https://github.com/janedoe'],
}

const article = (post) => ({
  '@type': 'BlogPosting',
  headline: post.title,
  datePublished: post.published,         // full ISO dates — "2024" alone is invalid
  dateModified: post.updated,
  image: \`\${SITE}/blog/\${post.slug}/opengraph-image\`,
  author: { '@id': \`\${SITE}/#person\` }, // reference, not a copy
})

<JsonLd data={{ '@context': 'https://schema.org', '@graph': [person, article(post)] }} />`,
      },
      { type: 'h2', id: 'types', text: 'Types worth adding' },
      {
        type: 'ul',
        items: [
          'Person (site-wide) with sameAs links to your profiles and alternateName for spellings people search.',
          'ProfilePage on a personal homepage, with mainEntity pointing at the Person.',
          'BlogPosting or Article on posts, with real published and modified dates and an image.',
          'BreadcrumbList on nested pages.',
          'FAQPage where you show genuine questions and answers on the page.',
        ],
      },
      { type: 'h2', id: 'validate', text: 'Validate it' },
      {
        type: 'p',
        text: 'Paste your URL into Google’s Rich Results Test after deploying. Mine flagged two “non-critical” issues on a publication entry — a missing image and a date written as just a year. Fixing both took the result to zero warnings.',
      },
      {
        type: 'note',
        text: 'Only mark up what is visible on the page and true. Structured data that doesn’t match the content can be ignored or penalised.',
      },
    ],
  },

  // ───────────────────────── OG images ─────────────────────────
  {
    slug: 'dynamic-open-graph-images-nextjs',
    title: 'Dynamic Open Graph images in Next.js with opengraph-image.tsx',
    seoTitle: 'Dynamic Open Graph Images in Next.js (next/og)',
    description:
      'Generate a unique share image for every page in Next.js with opengraph-image.tsx and next/og: layout rules, dynamic routes, and wiring them into metadata.',
    published: D,
    updated: D,
    tags: ['Next.js', 'SEO', 'Open Graph'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'When a link is shared on LinkedIn, WhatsApp, X or Slack, the preview card is what people see first. Before the redesign, this site pointed at an og-image.jpg that didn’t exist, so every share showed a blank card. Now every page and article gets its own generated image — here is how.',
      },
      { type: 'h2', id: 'file', text: 'The opengraph-image.tsx file convention' },
      {
        type: 'p',
        text: 'Put an opengraph-image.tsx next to a page and Next.js serves it at /…/opengraph-image and adds the og:image tags automatically. With static rendering it is generated once at build time.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/opengraph-image.tsx
import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Jane Doe — Software Engineer'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
                    justifyContent: 'space-between', padding: 72, background: '#fff', color: '#0b0b0b' }}>
        <div style={{ display: 'flex', fontSize: 26, color: '#666' }}>SOFTWARE ENGINEER</div>
        <div style={{ display: 'flex', fontSize: 110, fontWeight: 600, letterSpacing: -4 }}>Jane Doe</div>
        <div style={{ display: 'flex', fontSize: 30 }}>example.com</div>
      </div>
    ),
    size
  )
}`,
      },
      { type: 'h2', id: 'rules', text: 'Layout rules that trip people up' },
      {
        type: 'ul',
        items: [
          'Every element with more than one child needs display: flex — the renderer supports a subset of CSS based on flexbox.',
          'Use inline style objects, not class names.',
          'Keep it to 1200×630, the size most platforms expect.',
          'Shrink the font size for long titles so they never overflow the card.',
        ],
      },
      { type: 'h2', id: 'dynamic', text: 'One image per article' },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/blog/[slug]/opengraph-image.tsx
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug)
  return ogCard({ eyebrow: 'Engineering notes', title: post?.title ?? 'Article' })
}`,
      },
      { type: 'h2', id: 'metadata', text: 'Watch out for metadata overriding it' },
      {
        type: 'p',
        text: 'If a page also sets openGraph.images in its own metadata, that value is what ends up in the HTML. I hit this: every article briefly showed the site-wide card. The fix was to pass each page’s own image path into the metadata helper — then check the og:image tag in the rendered HTML rather than assuming.',
      },
      {
        type: 'note',
        text: 'Test a card before sharing with LinkedIn’s Post Inspector or by pasting the link into a private chat.',
      },
    ],
  },

  // ───────────────────────── No-flash dark mode ─────────────────────────
  {
    slug: 'nextjs-dark-mode-themes-without-flash',
    title: 'Dark mode and multiple themes in Next.js without a flash of the wrong theme',
    seoTitle: 'Next.js Dark Mode and Themes Without Flash (No FOUC)',
    description:
      'Add dark mode and multiple colour themes to Next.js with CSS variables and a tiny pre-paint script, so the saved theme shows from the first frame.',
    published: D,
    updated: D,
    tags: ['Next.js', 'CSS', 'Tailwind CSS', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'This site has five colour themes that visitors can switch between, and the chosen one appears from the very first frame — no flash of the default theme on reload. The whole system is CSS variables plus about ten lines of JavaScript.',
      },
      { type: 'h2', id: 'vars', text: 'Themes are just sets of CSS variables' },
      {
        type: 'code',
        lang: 'css',
        code: `:root, [data-theme='light'] { --paper: #ffffff; --ink: #0b0b0b; --accent: #082e44; }
[data-theme='midnight']     { --paper: #0b0f17; --ink: #e8ecf3; --accent: #e3b65b; }
[data-theme='forest']       { --paper: #0e1512; --ink: #e9efe9; --accent: #b9e28c; }

body { background: var(--paper); color: var(--ink); }`,
      },
      {
        type: 'p',
        text: 'With Tailwind v4, map the variables into the theme (--color-paper: var(--paper)) and utilities like bg-paper and text-ink follow whichever theme is active.',
      },
      { type: 'h2', id: 'flash', text: 'Why the flash happens' },
      {
        type: 'p',
        text: 'The server cannot know which theme a visitor picked last time, because that lives in localStorage. If you apply it in a React effect, the page first paints with the default theme, then switches — the familiar flash.',
      },
      { type: 'h2', id: 'script', text: 'The fix: a blocking script in <head>' },
      {
        type: 'code',
        lang: 'tsx',
        code: `const THEME_BOOT = \`(function(){try{
  var t = localStorage.getItem('theme-id');
  var dark = { midnight: true, forest: true };
  if (t) { document.documentElement.dataset.theme = t;
           document.documentElement.classList.toggle('dark', !!dark[t]); }
}catch(e){}})();\`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' data-theme='light' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}`,
      },
      {
        type: 'p',
        text: 'The script runs before the body is painted, so the saved theme is in place for the first frame. suppressHydrationWarning on <html> tells React the attribute difference is expected.',
      },
      { type: 'h2', id: 'switch', text: 'Switching themes' },
      {
        type: 'code',
        lang: 'ts',
        code: `export function applyTheme(id: string, isDark: boolean) {
  document.documentElement.dataset.theme = id
  document.documentElement.classList.toggle('dark', isDark)   // keeps Tailwind dark: variants working
  try { localStorage.setItem('theme-id', id) } catch {}
}`,
      },
      {
        type: 'note',
        text: 'The same pre-paint trick works for any per-visitor display setting — this site uses it for accessibility preferences like text size and high contrast too.',
      },
    ],
  },

  // ───────────────────────── IndexNow ─────────────────────────
  {
    slug: 'indexnow-nextjs-bing-fast-indexing',
    title: 'IndexNow with Next.js: get new pages indexed by Bing in hours, not weeks',
    seoTitle: 'IndexNow with Next.js: Faster Bing Indexing',
    description:
      'Set up IndexNow on a Next.js site: host the key file, submit every sitemap URL after each deploy with a small Node script, and what it does and doesn’t do.',
    published: D,
    updated: D,
    tags: ['Next.js', 'SEO', 'Node.js'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Search engines discover new pages by crawling, which can take days or weeks for a small site. IndexNow lets you tell participating engines — Bing (which also feeds DuckDuckGo and Yahoo), Yandex, Seznam and Naver — the moment URLs change. I run it after every deploy of this site.',
      },
      { type: 'h2', id: 'key', text: '1. Host a key file' },
      {
        type: 'p',
        text: 'Generate a random key and serve it as a text file at the root of your site. Search engines fetch it to confirm you own the domain. In Next.js, a file in /public is enough.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `KEY=$(node -e "console.log(require('crypto').randomBytes(16).toString('hex'))")
printf "%s" "$KEY" > "public/$KEY.txt"`,
      },
      { type: 'h2', id: 'script', text: '2. Submit your sitemap URLs' },
      {
        type: 'code',
        lang: 'js',
        code: `// scripts/indexnow.mjs  —  run with: node scripts/indexnow.mjs
const SITE = 'https://example.com'
const KEY = 'your-key'

const xml = await (await fetch(\`\${SITE}/sitemap.xml\`)).text()
const urlList = [...xml.matchAll(/<loc>(.*?)<\\/loc>/g)].map((m) => m[1])

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: \`\${SITE}/\${KEY}.txt\`, urlList }),
})
console.log(\`Submitted \${urlList.length} URLs → HTTP \${res.status}\`)`,
      },
      {
        type: 'p',
        text: 'Add it to package.json as "indexnow": "node scripts/indexnow.mjs" and run it once the deploy has finished — the key file and new pages must already be live. A 200 or 202 response means the submission was accepted.',
      },
      { type: 'h2', id: 'expectations', text: 'What it does and doesn’t do' },
      {
        type: 'ul',
        items: [
          'It speeds up discovery and recrawling on participating engines; it does not guarantee indexing or rankings.',
          'Google does not use IndexNow. For Google, submit your sitemap in Search Console and use URL Inspection → Request indexing for important pages.',
          'Only submit URLs that actually changed or are new; don’t spam the endpoint.',
        ],
      },
    ],
  },

  // ───────────────────────── FastAPI pagination ─────────────────────────
  {
    slug: 'fastapi-pagination-offset-vs-cursor',
    title: 'FastAPI pagination: offset vs cursor (keyset) pagination, with examples',
    seoTitle: 'FastAPI Pagination: Offset vs Cursor (Keyset)',
    description:
      'Offset vs cursor (keyset) pagination in FastAPI: how each works, why OFFSET slows down on big tables, and how to build stable cursor pagination.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Python', 'SQL', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Every list endpoint eventually needs pagination, and the choice between offset and cursor pagination decides how it behaves at 500 rows versus 500,000. Here are both, in FastAPI, with the trade-offs I weigh when building APIs for large catalogs.',
      },
      { type: 'h2', id: 'offset', text: 'Offset pagination' },
      {
        type: 'code',
        lang: 'python',
        code: `@app.get("/products")
async def list_products(limit: int = Query(50, le=200), offset: int = Query(0, ge=0)):
    rows = await db.fetch_all(
        "SELECT id, name, price FROM products ORDER BY created_at DESC, id DESC "
        "LIMIT :limit OFFSET :offset",
        {"limit": limit, "offset": offset},
    )
    return {"items": rows, "next_offset": offset + len(rows)}`,
      },
      {
        type: 'ul',
        items: [
          'Pros: simple, supports “jump to page 37”, works with any sort order.',
          'Cons: the database still walks past every skipped row, so deep pages get slower; inserts and deletes while paging cause duplicates or gaps.',
        ],
      },
      { type: 'h2', id: 'cursor', text: 'Cursor (keyset) pagination' },
      {
        type: 'p',
        text: 'Instead of “skip N rows”, the client says “give me rows after this one”. The cursor encodes the sort values of the last row it saw, and the query uses an indexed comparison — fast at any depth.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `import base64, json
from datetime import datetime

def encode(created_at: datetime, id: int) -> str:
    return base64.urlsafe_b64encode(json.dumps([created_at.isoformat(), id]).encode()).decode()

def decode(cursor: str) -> tuple[str, int]:
    created_at, id = json.loads(base64.urlsafe_b64decode(cursor))
    return created_at, id

@app.get("/products/feed")
async def feed(limit: int = Query(50, le=200), cursor: str | None = None):
    where, params = "TRUE", {"limit": limit + 1}
    if cursor:
        created_at, last_id = decode(cursor)
        where = "(created_at, id) < (:created_at, :last_id)"   # row-value comparison
        params |= {"created_at": created_at, "last_id": last_id}
    rows = await db.fetch_all(
        f"SELECT id, name, price, created_at FROM products WHERE {where} "
        "ORDER BY created_at DESC, id DESC LIMIT :limit", params)
    has_more = len(rows) > limit
    rows = rows[:limit]
    next_cursor = encode(rows[-1]["created_at"], rows[-1]["id"]) if has_more else None
    return {"items": rows, "next_cursor": next_cursor}`,
      },
      {
        type: 'p',
        text: 'Fetching limit + 1 rows tells you whether another page exists without a separate count query. The id tie-breaker makes the order unique, so no row is ever skipped or repeated. An index on (created_at, id) makes each page a quick index range scan.',
      },
      { type: 'h2', id: 'choose', text: 'Which to use' },
      {
        type: 'ul',
        items: [
          'Admin tables with page numbers and modest size: offset is fine.',
          'Infinite scroll, feeds, exports, sync jobs or very large tables: cursor.',
          'Data grids that need arbitrary sorting on huge datasets: combine server-side sort with an index per sortable column, and consider keyset for deep scrolling.',
        ],
      },
    ],
  },

  // ───────────────────────── TanStack Virtual ─────────────────────────
  {
    slug: 'react-virtualized-list-tanstack-virtual',
    title: 'Render 10,000+ rows smoothly in React with TanStack Virtual',
    seoTitle: '@tanstack/react-virtual Tutorial: Virtualize Lists in React',
    description:
      'TanStack Virtual (@tanstack/react-virtual) step by step: how virtualization works, a complete useVirtualizer list example and dynamic row heights.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Performance'],
    relatedCase: 'multi-cart-nextjs-fastapi',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A cart with 1,000+ line items or a list of 10,000 products will make React sluggish if every row is in the DOM. Virtualization renders only the rows in view plus a small buffer, so the cost stays the same however long the list is.',
      },
      { type: 'h2', id: 'how', text: 'How virtualization works' },
      {
        type: 'p',
        text: 'A scroll container holds one tall inner element sized to the full list’s height, so the scrollbar behaves normally. As you scroll, the virtualizer calculates which rows intersect the viewport and renders just those, positioned absolutely at their offsets.',
      },
      { type: 'h2', id: 'code', text: 'A complete example' },
      {
        type: 'code',
        lang: 'bash',
        code: `npm install @tanstack/react-virtual`,
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useRef } from 'react'
import { useVirtualizer } from '@tanstack/react-virtual'

export function ProductList({ items }: { items: { id: string; name: string }[] }) {
  const parentRef = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 48,   // px per row (an estimate is fine)
    overscan: 8,              // extra rows above/below for smooth scrolling
  })

  return (
    <div ref={parentRef} style={{ height: 600, overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((row) => (
          <div
            key={items[row.index].id}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%',
                     height: row.size, transform: \`translateY(\${row.start}px)\` }}>
            {items[row.index].name}
          </div>
        ))}
      </div>
    </div>
  )
}`,
      },
      { type: 'h2', id: 'dynamic', text: 'Rows with different heights' },
      {
        type: 'p',
        text: 'If row heights vary, let the virtualizer measure each rendered row: pass ref={virtualizer.measureElement} and data-index={row.index} on the row element, and keep estimateSize close to the typical height. Measured sizes replace the estimates as rows appear.',
      },
      { type: 'h2', id: 'tips', text: 'Tips' },
      {
        type: 'ul',
        items: [
          'Key rows by a stable id, not the index, so editing or reordering doesn’t remount rows.',
          'Memoise row components so scrolling only renders rows entering the viewport.',
          'Keep heavy work (formatting, totals) outside the row render.',
          'For very large server-side datasets, combine virtualization with paginated loading — or use a data grid built for it, such as AG Grid’s Server-Side Row Model.',
        ],
      },
    ],
  },

  // ───────────────────────── Debounce vs throttle ─────────────────────────
  {
    slug: 'debounce-vs-throttle-react-hooks',
    title: 'Debounce vs throttle in React, with simple custom hooks',
    seoTitle: 'Debounce vs Throttle in React (with Custom Hooks)',
    description:
      'The difference between debounce and throttle, when to use each, and small TypeScript useDebounce and useThrottle hooks for search, autosave and scroll.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Search boxes, autosave, resize handlers and quantity inputs all fire far more often than your API or your render loop wants. Debounce and throttle are the two standard fixes — they sound similar but solve different problems.',
      },
      { type: 'h2', id: 'difference', text: 'The difference in one sentence each' },
      {
        type: 'ul',
        items: [
          'Debounce waits until events stop for a set time, then runs once — “run after the user pauses”.',
          'Throttle runs at most once per interval while events keep coming — “run regularly, but not too often”.',
        ],
      },
      { type: 'h2', id: 'when', text: 'When to use which' },
      {
        type: 'ul',
        items: [
          'Debounce: search-as-you-type, autosave, validating a field, sending a quantity change once the user stops typing.',
          'Throttle: scroll and resize handlers, drag position updates, analytics on continuous events.',
        ],
      },
      { type: 'h2', id: 'usedebounce', text: 'useDebounce' },
      {
        type: 'code',
        lang: 'ts',
        code: `import { useEffect, useState } from 'react'

export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)          // reset the timer on every change
  }, [value, delay])
  return debounced
}

// Usage: only search once typing pauses for 300ms
const [query, setQuery] = useState('')
const debouncedQuery = useDebounce(query, 300)
useEffect(() => { if (debouncedQuery) search(debouncedQuery) }, [debouncedQuery])`,
      },
      { type: 'h2', id: 'usethrottle', text: 'useThrottledCallback' },
      {
        type: 'code',
        lang: 'ts',
        code: `import { useCallback, useRef } from 'react'

export function useThrottledCallback<A extends unknown[]>(fn: (...args: A) => void, interval = 100) {
  const last = useRef(0)
  return useCallback((...args: A) => {
    const now = Date.now()
    if (now - last.current >= interval) {
      last.current = now
      fn(...args)
    }
  }, [fn, interval])
}

// Usage: update a sticky header at most every 100ms while scrolling
const onScroll = useThrottledCallback(() => setScrolled(window.scrollY > 40), 100)`,
      },
      { type: 'h2', id: 'tips', text: 'Tips' },
      {
        type: 'ul',
        items: [
          'Pick the delay from the user’s point of view: 250–400 ms feels responsive for search.',
          'Cancel in-flight requests when a newer debounced value arrives, so results never arrive out of order.',
          'For scroll-driven UI, consider IntersectionObserver or CSS scroll-driven animations before reaching for throttled handlers.',
        ],
      },
    ],
  },
]
