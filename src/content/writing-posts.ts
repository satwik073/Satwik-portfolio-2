/**
 * Long-form articles — one per case study. Facts about Satwik's work come from
 * the résumé; everything else is technique explanation. Add your own numbers,
 * screenshots and lessons over time: unique detail is what keeps them ranking.
 */
import type { Post } from './writing'

const D = '2026-11-29'

export const MORE_POSTS: Post[] = [
  // ───────────────────────────── PIM ─────────────────────────────
  {
    slug: 'building-a-pim-admin-in-react',
    title: 'Building a PIM admin in React for 100K+ SKU catalogs',
    seoTitle: 'Build a PIM Admin in React: Variants, Attributes, Media',
    description:
      'How to build a Product Information Management (PIM) admin in React for 100K+ SKUs: attribute schemas, variants, media upload and bulk editing.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'PIM', 'E-commerce', 'Data modeling'],
    relatedCase: 'pim-admin-100k-skus',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A Product Information Management (PIM) system is where a commerce business keeps its product data correct: names, descriptions, attributes, variants, prices and media, before any of it reaches a storefront, a sales rep or a marketplace. At WizCommerce I built our PIM admin from scratch in React for enterprise B2B catalogs that exceed 100,000 SKUs. Tools like Akeneo and Salsify solve the same problem as standalone products; this article covers the design decisions that matter when you build one into your own platform.',
      },
      { type: 'h2', id: 'model', text: 'Model the product, not the form' },
      {
        type: 'p',
        text: 'The biggest early mistake in a PIM is hard-coding product fields into forms. A furniture wholesaler needs dimensions and materials; a lighting brand needs wattage and bulb type. If every new attribute means a code change, the admin never keeps up. Instead, treat attributes as data: each catalog defines attribute definitions (name, type, unit, validation, whether it varies by variant), and the UI renders editors from those definitions.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `type AttributeType = 'text' | 'number' | 'select' | 'multiselect' | 'boolean' | 'dimension'

interface AttributeDef {
  id: string
  label: string
  type: AttributeType
  unit?: string            // "cm", "W", "kg"
  options?: string[]       // for select / multiselect
  required: boolean
  variesByVariant: boolean // e.g. colour varies, material doesn't
}

interface Product {
  id: string
  sku: string
  attributes: Record<string, unknown>  // keyed by AttributeDef.id
  variants: { sku: string; attributes: Record<string, unknown> }[]
  media: { url: string; alt: string; position: number }[]
}`,
      },
      {
        type: 'p',
        text: 'With definitions driving the UI, one generic attribute editor handles every catalog. Adding a new attribute becomes a configuration change, not a deploy.',
      },
      { type: 'h2', id: 'variants', text: 'Variants without combinatorial chaos' },
      {
        type: 'p',
        text: 'Variants (size, colour, finish) multiply quickly: five sizes and eight colours is forty SKUs. The admin should let people pick the variant axes, generate the combinations, and then edit only what differs. Attributes marked as not varying are inherited from the parent product, so a description edit happens once, not forty times.',
      },
      { type: 'h2', id: 'media', text: 'Media management' },
      {
        type: 'ul',
        items: [
          'Upload straight to object storage from the browser with signed URLs, so large files never pass through your API servers.',
          'Store ordering explicitly (a position field) so drag-to-reorder is a single update.',
          'Require alt text at upload time — it is good for accessibility and for search.',
          'Attach media to the product or to specific variants, so the red chair shows red photos.',
        ],
      },
      { type: 'h2', id: 'scale', text: 'Staying usable at 100K+ SKUs' },
      {
        type: 'p',
        text: 'At this size, list views must be server-driven: paginated or using a server-side data grid, with search, sort and filters executed by the database. Editing should be scoped — open one product, or select many and apply a bulk change — rather than loading the catalog into the browser. Validation belongs on both sides: instant feedback in the form, and authoritative checks on the server before anything reaches downstream systems.',
      },
      {
        type: 'note',
        text: 'Reusable React building blocks — attribute editors, media manager, variant matrix — are what made the PIM fast to extend. New product types reuse the same components.',
      },
      { type: 'h2', id: 'takeaways', text: 'Takeaways' },
      {
        type: 'ul',
        items: [
          'Drive the UI from attribute definitions, not hard-coded fields.',
          'Generate variants from axes and inherit everything that doesn’t vary.',
          'Keep the catalog on the server; the browser edits one product or one bulk selection at a time.',
        ],
      },
    ],
  },

  // ───────────────────────────── Migration ─────────────────────────────
  {
    slug: 'migrating-wordpress-php-to-nextjs',
    title: 'Migrating a legacy PHP/WordPress platform to Next.js, one flow at a time',
    seoTitle: 'Migrate WordPress/PHP to Next.js Without a Big Rewrite',
    description:
      'Move a WordPress or PHP site to Next.js one flow at a time: proxy old routes with rewrites, rebuild pages as React components, and keep your SEO.',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'WordPress', 'PHP', 'Migration'],
    relatedCase: 'php-wordpress-to-nextjs-migration',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'At WizCommerce I migrated core functionality of a legacy PHP/WordPress platform to Next.js, rebuilding templates and application flows as reusable React components. Big-bang rewrites of production systems rarely go well: they stall feature work for months and ship every risk at once. This is the incremental approach I recommend for moving a WordPress or PHP application to Next.js.',
      },
      { type: 'h2', id: 'strangler', text: 'Strangle the old system, don’t replace it overnight' },
      {
        type: 'p',
        text: 'The strangler-fig pattern puts the new application in front of the old one. Next.js serves the routes you have migrated and forwards everything else to the legacy server. Users see one site; you move one flow at a time and retire the old path only when the new one is proven.',
      },
      {
        type: 'code',
        lang: 'js',
        code: `// next.config.mjs — routes Next.js doesn't handle fall through to the legacy app
export default {
  async rewrites() {
    return {
      fallback: [
        { source: '/:path*', destination: 'https://legacy.example.com/:path*' },
      ],
    }
  },
}`,
      },
      {
        type: 'p',
        text: 'Fallback rewrites only apply when no Next.js page matches, so every page you build automatically takes over its URL while the rest keeps working unchanged.',
      },
      { type: 'h2', id: 'flows', text: 'Migrate flows, not pages' },
      {
        type: 'p',
        text: 'Pick a complete user flow — browsing a category, viewing a product, checking out — and migrate it end to end. Half-migrated flows force users to bounce between two stacks with different sessions and styles. Prioritise flows that change often or hurt the most, because that is where the faster stack pays off first.',
      },
      { type: 'h2', id: 'components', text: 'Turn templates into reusable components' },
      {
        type: 'p',
        text: 'PHP templates mix data fetching, markup and logic. When rebuilding, separate them: server components or data loaders fetch, small presentational React components render. The first flows are slow because you are building the component library; every flow after that is assembled from parts that already exist.',
      },
      { type: 'h2', id: 'seo', text: 'Protect SEO during the move' },
      {
        type: 'ul',
        items: [
          'Keep URLs identical where possible; where they must change, add permanent (308) redirects.',
          'Carry over titles, meta descriptions, canonical tags and structured data, then compare old and new HTML.',
          'Regenerate the sitemap from the new routes and resubmit it in Search Console.',
          'Watch crawl errors and rankings for a few weeks after each flow goes live.',
        ],
      },
      { type: 'h2', id: 'parity', text: 'Prove parity before you switch' },
      {
        type: 'p',
        text: 'Before routing traffic to a migrated flow, compare it with the legacy version: the same inputs should produce the same outputs, prices and states. Feature flags let you send a small share of traffic to the new flow first and roll back instantly if something is off.',
      },
      {
        type: 'note',
        text: 'The payoff of migrating flow by flow is that every release is shippable. Feature work never has to stop while the platform modernises underneath it.',
      },
    ],
  },

  // ───────────────────────────── Kanban ─────────────────────────────
  {
    slug: 'building-a-kanban-board-in-react',
    title: 'Building a real-time drag-and-drop Kanban board in React',
    seoTitle: 'React Kanban Board Tutorial: Drag and Drop Like Trello',
    description:
      'Build a Jira/Trello-style Kanban board in React and TypeScript: drag and drop, card ordering with fractional ranks, optimistic moves and real-time sync.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Kanban', 'Drag and drop', 'Real-time'],
    relatedCase: 'crm-kanban-board',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'I built the CRM Kanban board inside the WizCommerce platform from 0-to-1 with React, TypeScript and REST APIs: pipeline stages as columns, deals as cards you drag between them, and real-time updates so the whole sales team sees the same board. It is the same column-and-card model people know from Jira, Trello and HubSpot deal pipelines. Here is how the pieces fit together.',
      },
      { type: 'h2', id: 'dnd', text: 'Drag and drop that works everywhere' },
      {
        type: 'p',
        text: 'Use a maintained drag-and-drop library rather than the raw HTML5 drag API, which is awkward on touch devices and hard to make accessible. Libraries such as dnd-kit provide pointer, touch and keyboard sensors, collision detection and screen-reader announcements, which matters for a tool people use all day.',
      },
      { type: 'h2', id: 'ordering', text: 'Ordering cards without renumbering everything' },
      {
        type: 'p',
        text: 'If each card stores an integer position, moving one card means renumbering every card below it — many writes, and conflicts when two people move cards at once. Fractional ordering avoids this: give each card a sortable rank and, when a card lands between two others, assign a rank between theirs. Jira’s LexoRank is a well-known version of this idea. A move then updates exactly one row.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// Minimal fractional ranking: the new card sits between its neighbours.
function rankBetween(before?: number, after?: number): number {
  if (before === undefined && after === undefined) return 1
  if (before === undefined) return after! - 1
  if (after === undefined) return before + 1
  return (before + after) / 2
}

// PATCH /deals/:id  { stageId, rank }  — one row changes per move`,
      },
      {
        type: 'p',
        text: 'Floating-point midpoints eventually run out of precision after many moves in the same spot, so production systems use string-based ranks or periodically rebalance a column in the background.',
      },
      { type: 'h2', id: 'optimistic', text: 'Feel instant, stay correct' },
      {
        type: 'p',
        text: 'Move the card in the UI the moment it is dropped, then send the change to the API. If the request fails, put the card back and tell the user. This optimistic approach makes the board feel instant even on a slow network, while the server stays the source of truth.',
      },
      { type: 'h2', id: 'realtime', text: 'Keeping everyone’s board in sync' },
      {
        type: 'ul',
        items: [
          'Push changes to other viewers (WebSockets or server-sent events) instead of making them refresh.',
          'Apply incoming updates by card id and rank, so a remote move slots in without re-rendering the whole board.',
          'Ignore echoes of your own optimistic changes, or reconcile them, so cards don’t jump twice.',
          'On reconnect, refetch the board to recover anything missed while offline.',
        ],
      },
      { type: 'h2', id: 'takeaways', text: 'Takeaways' },
      {
        type: 'ul',
        items: [
          'Borrow the Kanban model users already know — it needs no training.',
          'Rank cards fractionally so each move is a single write.',
          'Be optimistic in the UI and authoritative on the server.',
        ],
      },
    ],
  },

  // ───────────────────────────── Multi-cart ─────────────────────────────
  {
    slug: 'multi-cart-nextjs-fastapi-optimistic-updates',
    title: 'Multi-cart with Next.js and FastAPI: optimistic updates at 1,000+ items',
    seoTitle: 'Multiple Carts in Next.js + FastAPI with Optimistic UI',
    description:
      'Build multi-cart for B2B e-commerce with Next.js and FastAPI: the data model, idempotent APIs, optimistic updates and rendering 1,000+ cart items.',
    published: D,
    updated: D,
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'E-commerce', 'Optimistic UI'],
    relatedCase: 'multi-cart-nextjs-fastapi',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Consumer stores need one cart. B2B buyers and sales reps often need several at once — one per store location, season or customer — each holding hundreds or thousands of products. At WizCommerce I built multi-cart functionality with Next.js, TypeScript and FastAPI REST APIs, letting users create and manage multiple carts with 1,000+ products each, using optimistic updates to keep interactions responsive.',
      },
      { type: 'h2', id: 'model', text: 'The data model' },
      {
        type: 'code',
        lang: 'python',
        code: `# carts:       id, owner_id, customer_id, name, status ('open' | 'submitted'), updated_at
# cart_items:  id, cart_id, product_id, quantity, unit_price_snapshot, updated_at
#              UNIQUE (cart_id, product_id)

from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI()

class SetQuantity(BaseModel):
    quantity: int = Field(ge=0)  # 0 removes the line

@app.put("/carts/{cart_id}/items/{product_id}")
async def set_quantity(cart_id: str, product_id: str, body: SetQuantity):
    # Upsert keyed on (cart_id, product_id): safe to retry, last write wins.
    ...`,
      },
      {
        type: 'p',
        text: 'Two choices make the API robust. Setting an absolute quantity (rather than “add one”) makes every request idempotent, so retries never double-count. And a unique key on cart and product turns adds and edits into the same upsert.',
      },
      { type: 'h2', id: 'optimistic', text: 'Optimistic updates' },
      {
        type: 'p',
        text: 'With 1,000+ lines, waiting for the server on every quantity change feels broken. Update local state immediately, send the request in the background, and roll back that single line if it fails. Debounce rapid changes to the same line — typing “120” should send one request, not three.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `async function setQuantity(cartId: string, productId: string, qty: number) {
  const previous = cart.get(productId)
  cart.set(productId, qty)                 // 1. update the UI now
  try {
    await api.put(\`/carts/\${cartId}/items/\${productId}\`, { quantity: qty })
  } catch {
    cart.set(productId, previous)          // 2. roll back just this line
    toast.error('Couldn’t update quantity — please retry')
  }
}`,
      },
      { type: 'h2', id: 'scale', text: 'Rendering 1,000+ line items' },
      {
        type: 'ul',
        items: [
          'Virtualise long lists so only visible rows are in the DOM.',
          'Key rows by product id and memoise them, so editing one line re-renders one line.',
          'Compute totals from a normalised map of lines instead of re-walking arrays on every keystroke.',
          'Snapshot prices on the line item, then re-validate the whole cart against current prices at checkout.',
        ],
      },
      {
        type: 'note',
        text: 'The principle carries beyond carts: make writes idempotent, update the UI first, and let the server have the final word.',
      },
    ],
  },

  // ───────────────────────────── Performance ─────────────────────────────
  {
    slug: 'content-hashing-cache-busting-cdn-gcp',
    title: 'Content hashing, cache-busting and CDN caching: how we cut page loads by 65%',
    seoTitle: 'Cache-Busting and Content Hashing: Cut Page Load by 65%',
    description:
      'Cache static assets forever and still deploy instantly: content hashing, Cache-Control headers and CDN caching on GCP, with the exact headers to use.',
    published: D,
    updated: D,
    tags: ['Performance', 'GCP', 'CDN', 'Caching', 'Web vitals'],
    relatedCase: 'page-load-65-percent-faster',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'At WizCommerce I reduced page-load time by 65% across 80+ enterprise client sites through CDN caching, content hashing, cache-busting and asset-delivery optimisations on GCP. None of these techniques is new — Cloudflare and Vercel’s edge network apply the same ideas — but they only pay off when the details are right. This is the playbook.',
      },
      { type: 'h2', id: 'problem', text: 'The tension: cache forever vs. deploy safely' },
      {
        type: 'p',
        text: 'Browsers and CDNs are fastest when they can keep a file for a long time. But if app.js is cached for a year and you deploy a fix, users keep the broken version. Short cache lifetimes fix freshness and throw away the speed. Content hashing removes the trade-off.',
      },
      { type: 'h2', id: 'hashing', text: 'Content hashing: the file name is the version' },
      {
        type: 'p',
        text: 'Build tools can put a hash of each file’s contents into its name: app.3f9a2c.js. Change one byte and the name changes. A file whose name never changes can be cached forever; a new deploy simply references new names, so users get new code immediately and unchanged files stay cached.',
      },
      {
        type: 'code',
        lang: 'http',
        code: `# Hashed static assets (JS, CSS, fonts, images) — cache for a year, never revalidate
Cache-Control: public, max-age=31536000, immutable

# HTML documents — always check for a newer version
Cache-Control: no-cache`,
      },
      {
        type: 'p',
        text: 'The HTML is the one file that must stay fresh, because it is what points to the current hashed assets. Keep HTML on a short or no-cache policy and hashed assets on a long, immutable one.',
      },
      { type: 'h2', id: 'busting', text: 'Cache-busting done right' },
      {
        type: 'ul',
        items: [
          'Bust caches by changing the file name, not by adding ?v=123 query strings — some caches ignore or mishandle query strings.',
          'Never hash-name a file and also reuse the old name for different content.',
          'Purge the CDN only for files that can’t be hashed (HTML, a few well-known paths), not on every deploy.',
        ],
      },
      { type: 'h2', id: 'gcp', text: 'Serving it from the edge on GCP' },
      {
        type: 'p',
        text: 'On Google Cloud, static assets can be served from a Cloud Storage bucket behind an external HTTP(S) load balancer with Cloud CDN enabled. The CDN respects the Cache-Control headers set on each object, so getting the headers right at upload time is most of the work. Compression and modern image formats then reduce the bytes that do travel.',
      },
      { type: 'h2', id: 'measure', text: 'Measure before and after' },
      {
        type: 'p',
        text: 'Measure page load across real client sites before changing anything, then again after each step. Cache hit ratio at the CDN, time to first byte and Largest Contentful Paint show where the gains come from — and catch regressions when a new asset slips through without a hash.',
      },
      {
        type: 'note',
        text: 'Rule of thumb: hashed files are immutable for a year; the HTML that references them is always revalidated.',
      },
    ],
  },

  // ───────────────────────────── AI Web Studio ─────────────────────────────
  {
    slug: 'designing-ui-for-ai-generation-jobs',
    title: 'Designing product UX for slow, uncertain AI generation',
    seoTitle: 'UX Patterns for AI Image and Video Generation Apps',
    description:
      'How to design AI image and video generation UIs: async jobs, honest progress, refresh-safe state, retries and history. Patterns from a real product.',
    published: D,
    updated: D,
    tags: ['AI', 'Next.js', 'React', 'UX', 'Async jobs'],
    relatedCase: 'ai-web-studio',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'AI Web Studio is WizCommerce’s platform for generating videos, images and other AI-driven content for commerce teams — the same space as Canva’s AI tools, Runway and Adobe Firefly. I develop features for it, translating product requirements into application workflows. AI generation breaks a lot of assumptions normal web UIs make, so here are the patterns that matter.',
      },
      { type: 'h2', id: 'async', text: 'Treat every generation as a job' },
      {
        type: 'p',
        text: 'Generating an image can take seconds; a video can take minutes, and either can fail. Holding an HTTP request open for that long is fragile. Instead, submitting a prompt should create a job on the server and return its id immediately. The UI then follows the job — by polling or a push channel — until it completes or fails.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// POST /generations       -> { id, status: 'queued' }
// GET  /generations/:id   -> { id, status: 'queued' | 'running' | 'done' | 'failed', progress?, resultUrl?, error? }

type Generation = {
  id: string
  status: 'queued' | 'running' | 'done' | 'failed'
  progress?: number
  resultUrl?: string
  error?: string
}`,
      },
      { type: 'h2', id: 'refresh', text: 'Survive refreshes and closed tabs' },
      {
        type: 'p',
        text: 'Because jobs live on the server, users can refresh, close the tab or switch devices without losing work. On load, fetch the user’s recent jobs and resume tracking any still running. Nothing important should exist only in component state.',
      },
      { type: 'h2', id: 'feedback', text: 'Honest progress and easy retries' },
      {
        type: 'ul',
        items: [
          'Show real states (queued, generating, finishing) rather than a spinner that tells the user nothing.',
          'Let people keep working — queue another prompt or edit settings — while a job runs.',
          'Make failure recoverable: one click to retry with the same inputs, and a clear message when the input itself is the problem.',
          'Keep a history of generations so good results are never lost.',
        ],
      },
      { type: 'h2', id: 'cost', text: 'Respect cost and limits' },
      {
        type: 'p',
        text: 'Generation is expensive. Debounce accidental double-submits, show when a user is near a usage limit before they hit it, and avoid regenerating identical requests when a cached result already exists.',
      },
      {
        type: 'note',
        text: 'The shift in mindset: an AI feature is a long-running background process with a UI attached, not a request–response form.',
      },
    ],
  },

  // ───────────────────────────── Arobix ─────────────────────────────
  {
    slug: 'multi-tenant-saas-nextjs-prisma',
    title: 'Multi-tenant SaaS with Next.js and Prisma: subdomains, sub-accounts and data isolation',
    seoTitle: 'Multi-Tenant SaaS in Next.js: Subdomains, Prisma, Roles',
    description:
      'Build a multi-tenant SaaS with Next.js and Prisma: route tenants by subdomain, scope every query by tenant, and handle roles and invites. With code.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Prisma', 'MySQL', 'SaaS', 'Multi-tenancy'],
    relatedCase: 'arobix-design-studio',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Arobix Design Studio is an AI-powered, multi-tenant platform I built for agencies: each agency creates sub-accounts for its clients, with Kanban-style lane pipelines, an AI website builder, team invitations and a management dashboard. Platforms like GoHighLevel, Webflow and ClickFunnels serve similar needs. It runs on Next.js, Node.js, Prisma and MySQL, with Cloudflare and Sentry in production. Multi-tenancy shapes every layer, so this article focuses on that.',
      },
      { type: 'h2', id: 'routing', text: 'Resolving the tenant from the subdomain' },
      {
        type: 'p',
        text: 'Each tenant gets its own subdomain, such as acme.example.com. A wildcard DNS record points every subdomain at the same app, and a small piece of request-time code — middleware, called proxy in Next.js 16 — reads the host, finds the tenant and rewrites the request to a tenant-aware route.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// proxy.ts (middleware.ts before Next.js 16)
import { NextResponse, type NextRequest } from 'next/server'

export function proxy(req: NextRequest) {
  const host = req.headers.get('host') ?? ''
  const sub = host.split('.')[0]
  if (!sub || sub === 'www' || sub === 'app') return NextResponse.next()

  const url = req.nextUrl.clone()
  url.pathname = \`/t/\${sub}\${url.pathname}\`   // -> app/t/[tenant]/...
  return NextResponse.rewrite(url)
}`,
      },
      { type: 'h2', id: 'isolation', text: 'Data isolation: tenancy in the data model' },
      {
        type: 'p',
        text: 'In a shared database, every tenant-owned table carries a tenant id, and every query filters by it. The safest approach is to make that filter impossible to forget: resolve the tenant once per request and pass it into a small data-access layer that always scopes queries, instead of calling the ORM directly from pages.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// Every tenant-owned model has a tenantId; queries go through this helper.
export function forTenant(tenantId: string) {
  return {
    pipelines: () => prisma.pipeline.findMany({ where: { tenantId } }),
    lane: (id: string) => prisma.lane.findFirst({ where: { id, tenantId } }),
  }
}`,
      },
      { type: 'h2', id: 'roles', text: 'Roles, invitations and sub-accounts' },
      {
        type: 'ul',
        items: [
          'Model membership explicitly: a user belongs to tenants through a membership row with a role.',
          'Check the role on the server for every mutation, never only by hiding buttons.',
          'Invitations are tokens tied to a tenant and role; accepting one creates the membership.',
          'Agency owners see all their sub-accounts; client users only ever see their own.',
        ],
      },
      { type: 'h2', id: 'production', text: 'Running it in production' },
      {
        type: 'p',
        text: 'In production, Cloudflare handles caching in front of the app and Sentry handles monitoring. For a multi-tenant product, the most useful habit is attaching the tenant to every error report, so “something broke” becomes “this agency hit this bug” — a fixable issue.',
      },
    ],
  },

  // ───────────────────────────── Flux ─────────────────────────────
  {
    slug: 'browser-code-ide-webcontainers-nextjs',
    title: 'Building an AI code IDE in the browser with Next.js and WebContainers',
    seoTitle: 'Build a Browser Code IDE with WebContainers and Next.js',
    description:
      'Run Node.js in the browser with WebContainers and Next.js: boot, mount files, npm install, live preview, the COOP/COEP headers, and AI background jobs.',
    published: D,
    updated: D,
    tags: ['Next.js', 'WebContainers', 'AI', 'Developer tools', 'MCP'],
    relatedCase: 'flux-ai-code-ide',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Flux is an AI-powered code IDE I built that runs entirely in the browser, in the spirit of Cursor, StackBlitz and Replit. It supports in-browser project creation and code execution with WebContainers, AI-assisted code generation and contextual autocomplete, with background jobs so long AI operations never block the editor. This article explains how the core pieces work.',
      },
      { type: 'h2', id: 'webcontainers', text: 'Running Node.js inside a browser tab' },
      {
        type: 'p',
        text: 'WebContainers, from the StackBlitz team, run a Node.js environment inside the browser. You boot a container, mount a file tree, run commands like npm install, and the dev server’s URL is exposed back to the page for a live preview — no remote VM per user.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { WebContainer } from '@webcontainer/api'

const wc = await WebContainer.boot()
await wc.mount({
  'package.json': { file: { contents: JSON.stringify({ scripts: { dev: 'vite' } }) } },
  'index.html':   { file: { contents: '<h1>Hello</h1>' } },
})

const install = await wc.spawn('npm', ['install'])
await install.exit

await wc.spawn('npm', ['run', 'dev'])
wc.on('server-ready', (_port, url) => (preview.src = url))`,
      },
      { type: 'h2', id: 'headers', text: 'The headers you can’t skip' },
      {
        type: 'p',
        text: 'WebContainers rely on SharedArrayBuffer, which browsers only allow on cross-origin-isolated pages. The page hosting the IDE must send two headers, and every resource it embeds must be compatible with them.',
      },
      {
        type: 'code',
        lang: 'http',
        code: `Cross-Origin-Embedder-Policy: require-corp
Cross-Origin-Opener-Policy: same-origin`,
      },
      { type: 'h2', id: 'ai', text: 'AI generation as background jobs' },
      {
        type: 'p',
        text: 'Generating or refactoring code with a model can take a while. Running it as a background job means the user keeps typing, running and previewing while the job works, and its result arrives as a reviewable change rather than freezing the editor. Recording each job’s inputs and output makes it easy to retry or discard.',
      },
      { type: 'h2', id: 'context', text: 'Context makes autocomplete useful' },
      {
        type: 'ul',
        items: [
          'Send the code around the cursor, not just the current line.',
          'Include relevant open files and the project’s file tree so suggestions match real names and imports.',
          'Keep requests small and cancel stale ones as the user keeps typing.',
          'Tool protocols such as MCP let the model read project context through well-defined tools instead of one giant prompt.',
        ],
      },
      {
        type: 'note',
        text: 'The browser is now a capable runtime. Executing code locally in the tab keeps the IDE fast and cheap to run, while the AI work happens asynchronously alongside it.',
      },
    ],
  },
]
