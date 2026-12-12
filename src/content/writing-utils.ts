/**
 * Helpers on top of the articles: reading time, topic hubs, per-case lists.
 */
import { PUBLISHED_POSTS, type Post } from './writing'

/** Plain-text word count of an article body (code included, it's still reading). */
export function wordCount(p: Post): number {
  const text = p.body
    .map((b) => ('text' in b ? b.text : 'items' in b ? b.items.join(' ') : 'code' in b ? b.code : ''))
    .join(' ')
  return text.split(/\s+/).filter(Boolean).length
}

/** Reading time at ~220 words per minute, at least 1. */
export const readingMinutes = (p: Post) => Math.max(1, Math.round(wordCount(p) / 220))

export const slugifyTag = (t: string) => t.toLowerCase().replace(/\./g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/**
 * Curated topic hubs. Only these get a hub page (each with its own intro), so
 * there are no thin tag pages. A hub needs at least 3 published articles.
 */
export const TOPICS: { tag: string; title: string; intro: string }[] = [
  {
    tag: 'AG Grid',
    title: 'AG Grid articles and tutorials',
    intro:
      'Practical guides to AG Grid for large datasets — the Server-Side Row Model (SSRM), server-side sorting, filtering and grouping, refreshing data and choosing the right row model. Written from building grids that handle 500K+ records across enterprise products.',
  },
  {
    tag: 'Next.js',
    title: 'Next.js articles and tutorials',
    intro:
      'Hands-on Next.js App Router guides: SEO and metadata, structured data, Open Graph images, caching on Vercel, performance and Core Web Vitals, migrations from WordPress and PHP, and multi-tenant SaaS patterns — with working code.',
  },
  {
    tag: 'React',
    title: 'React articles and tutorials',
    intro:
      'React techniques that hold up in production: drag-and-drop Kanban boards, optimistic UI, virtualized lists, state management, forms and data fetching, and keeping large, data-heavy interfaces fast.',
  },
  {
    tag: 'JavaScript',
    title: 'JavaScript articles and tutorials',
    intro:
      'JavaScript fundamentals explained with runnable examples: the event loop and microtasks, closures, promises and async patterns, and the modern array methods — the concepts behind every React and Node.js codebase, and behind most interview questions.',
  },
  {
    tag: 'TypeScript',
    title: 'TypeScript articles and tutorials',
    intro:
      'Type-safe patterns for React and Next.js applications — typed API requests and responses, component props, state modelling and the TypeScript that keeps large front-end codebases maintainable.',
  },
  {
    tag: 'FastAPI',
    title: 'FastAPI articles and tutorials',
    intro:
      'Building APIs with FastAPI for real front ends: pagination, AG Grid server-side endpoints, data access with PostgreSQL, CORS with a Next.js app and API design that front-end teams enjoy using.',
  },
  {
    tag: 'SQL',
    title: 'SQL and PostgreSQL articles',
    intro:
      'Database work from the front end’s point of view: PostgreSQL indexes for sorting and filtering, reading EXPLAIN plans, keyset pagination, async SQLAlchemy with FastAPI and avoiding N+1 queries in Prisma.',
  },
  {
    tag: 'Python',
    title: 'Python articles and tutorials',
    intro:
      'Python for web back ends: FastAPI endpoints that serve data grids, pagination, async database access, CORS and background work — written for developers who also own the front end.',
  },
  {
    tag: 'Performance',
    title: 'Web performance articles',
    intro:
      'Making web apps fast and keeping them fast: caching and CDN strategy, Core Web Vitals, rendering huge lists and grids, and the changes that took this site to a 100 PageSpeed score.',
  },
  {
    tag: 'SEO',
    title: 'SEO for developers',
    intro:
      'Technical SEO for developers building with Next.js: metadata, canonical URLs, sitemaps, structured data, Open Graph images and fast indexing — the setup behind this site’s 100 SEO score.',
  },
]

export const postsForTag = (tag: string) => PUBLISHED_POSTS.filter((p) => p.tags.includes(tag))

/** Topics that have enough articles to deserve a hub page. */
export const TOPIC_HUBS = TOPICS.filter((t) => postsForTag(t.tag).length >= 3).map((t) => ({ ...t, slug: slugifyTag(t.tag) }))

export const hubForTag = (tag: string) => TOPIC_HUBS.find((h) => h.tag === tag)
export const getHub = (slug: string) => TOPIC_HUBS.find((h) => h.slug === slug)

/** Every published article that expands on a given case study. */
export const postsForCase = (caseSlug: string) => PUBLISHED_POSTS.filter((p) => p.relatedCase === caseSlug)
