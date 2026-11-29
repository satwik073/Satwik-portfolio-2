/**
 * Case studies — one indexable page each at /work/[slug].
 *
 * Each page targets the long-tail searches a recruiter or engineer actually
 * types ("ag-grid ssrm 500k rows", "php to next.js migration"), so the site
 * ranks for far more than the name alone.
 *
 * Facts (metrics, scope, stack) come straight from the résumé. The "approach"
 * notes explain the techniques involved — expand them with your own specifics
 * (screens, numbers, trade-offs) whenever you can: unique detail is what ranks.
 */
import { LINKS } from './profile'

export type CaseStudy = {
  slug: string
  title: string
  /** <title> — keep under ~60 chars */
  seoTitle: string
  /** meta description — keep under ~155 chars */
  description: string
  kind: 'Work' | 'Side project'
  org: string
  year: string
  role: string
  metric: { value: string; label: string }
  stack: readonly string[]
  /**
   * Well-known products this work is comparable to in concept — honest
   * comparisons that match how people search ("PIM like Akeneo"), never a
   * claim of affiliation or integration.
   */
  similarTo: readonly string[]
  context: string
  built: readonly string[]
  approach: readonly { heading: string; body: string }[]
  outcome: string
  link?: { label: string; href: string }
}

export const WORK: readonly CaseStudy[] = [
  {
    slug: 'ag-grid-ssrm-500k-records',
    title: 'Ag-Grid SSRM for 500K+ records',
    seoTitle: 'Ag-Grid SSRM for 500K+ Records',
    description:
      'How Satwik Kanhere designed Ag-Grid Server-Side Row Model workflows that keep 500K+ record grids responsive across three enterprise products at WizCommerce.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Frontend engineer',
    metric: { value: '500K+', label: 'records per grid, 3 products' },
    stack: ['React', 'TypeScript', 'Ag-Grid SSRM', 'REST APIs'],
    similarTo: ['Airtable', 'Google Sheets', 'Salesforce list views'],
    context:
      'Enterprise catalog, order and customer data at WizCommerce runs into hundreds of thousands of rows. Loading that into the browser up front makes a grid unusable, yet operations teams still need to sort, filter and edit it as if it were all there.',
    built: [
      'Data-intensive grid workflows on Ag-Grid’s Server-Side Row Model (SSRM), used across 3 enterprise products.',
      'Server-side data loading, so the browser only holds the rows being looked at.',
      'Batched API requests to keep scroll, sort and filter interactions responsive at 500K+ records.',
    ],
    approach: [
      {
        heading: 'Let the server own the dataset',
        body: 'With SSRM the grid requests rows in blocks as the user scrolls, and sorting, filtering and grouping are expressed as parameters to the API rather than computed in the browser. Memory stays flat no matter how large the table grows.',
      },
      {
        heading: 'Batch instead of chatter',
        body: 'Fast scrolling and quick filter changes can trigger a burst of block requests. Batching them keeps the backend load predictable and avoids rows arriving out of order.',
      },
      {
        heading: 'One pattern, three products',
        body: 'Building the workflow once and reusing it across products meant fixes and performance gains landed everywhere at the same time.',
      },
    ],
    outcome: 'Grids with 500K+ records stay responsive for everyday operations work across three enterprise products.',
  },
  {
    slug: 'pim-admin-100k-skus',
    title: 'PIM admin for 100K+ SKU catalogs',
    seoTitle: 'PIM Admin for 100K+ SKU Catalogs (React)',
    description:
      'Satwik Kanhere built WizCommerce’s PIM admin from scratch in React — products, media, variants and attributes for catalogs of 100K+ SKUs.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Frontend engineer · built from scratch',
    metric: { value: '100K+', label: 'SKUs per catalog' },
    stack: ['React', 'TypeScript', 'REST APIs'],
    similarTo: ['Akeneo', 'Salsify', 'Shopify product admin'],
    context:
      'B2B wholesalers on WizCommerce manage catalogs with well over a hundred thousand products, each with media, variants and custom attributes. The PIM is where that data is created and kept correct before it reaches storefronts and sales reps.',
    built: [
      'The PIM admin, built from scratch in React.',
      'Product creation, media management, variant configuration and attribute editing.',
      'Interfaces designed to stay usable for enterprise catalogs exceeding 100K+ SKUs.',
    ],
    approach: [
      {
        heading: 'Model the product, not the form',
        body: 'Variants and attributes differ by catalog, so the admin treats them as configurable structures rather than hard-coded fields — the same screens work for very different product types.',
      },
      {
        heading: 'Reusable building blocks',
        body: 'Media, variant and attribute editors are composed from shared React components, which keeps behaviour consistent and makes new product types cheap to support.',
      },
    ],
    outcome: 'A from-scratch PIM admin that enterprise customers use to manage catalogs of 100K+ SKUs.',
  },
  {
    slug: 'php-wordpress-to-nextjs-migration',
    title: 'PHP/WordPress → Next.js migration',
    seoTitle: 'PHP/WordPress to Next.js Migration',
    description:
      'Satwik Kanhere migrated core functionality of a legacy PHP/WordPress platform to Next.js at WizCommerce, rebuilding templates as reusable React components.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Frontend engineer',
    metric: { value: 'PHP → Next.js', label: 'core flows migrated' },
    stack: ['Next.js', 'React', 'TypeScript', 'PHP', 'WordPress'],
    similarTo: ['Headless WordPress', 'Vercel Commerce'],
    context:
      'Core flows lived in legacy PHP and WordPress templates that were slow to change and hard to test, which held back feature work.',
    built: [
      'Migrated core functionality from PHP/WordPress to Next.js.',
      'Rebuilt legacy templates and application flows as reusable React components.',
    ],
    approach: [
      {
        heading: 'Migrate flows, not pages',
        body: 'Moving one complete user flow at a time keeps every release shippable and lets the old and new systems run side by side until the old path can be retired.',
      },
      {
        heading: 'Components as the payoff',
        body: 'Each rebuilt template became a reusable React component, so later features are assembled from parts rather than rewritten.',
      },
    ],
    outcome: 'Better maintainability and faster feature development on a modern Next.js codebase.',
  },
  {
    slug: 'crm-kanban-board',
    title: 'In-platform CRM Kanban board, 0 → 1',
    seoTitle: 'Real-Time CRM Kanban Board in React',
    description:
      'Satwik Kanhere built WizCommerce’s in-platform CRM Kanban board from 0-to-1 in React and TypeScript — drag-and-drop pipeline stages, real-time updates.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Frontend engineer · 0 → 1',
    metric: { value: '0 → 1', label: 'built from scratch' },
    stack: ['React', 'TypeScript', 'REST APIs', 'Drag and drop', 'Kanban'],
    similarTo: ['Jira', 'Trello', 'HubSpot deal pipelines'],
    context:
      'Sales teams needed to see and move enterprise deals through their pipeline at a glance, not dig through tables. The answer was a Kanban board built into the WizCommerce platform itself, using the column-and-card model teams already know from tools like Jira and Trello: deals flow left to right through stages, and you move one by dragging its card.',
    built: [
      'A Kanban board built into the WizCommerce CRM, from 0-to-1 in React and TypeScript.',
      'Pipeline stages as columns, with drag-and-drop to move deals between them.',
      'Real-time updates so everyone on the team sees the same board.',
      'REST APIs behind every move, so the board always reflects the source of truth.'
    ],
    approach: [
      {
        heading: 'A familiar mental model',
        body: 'Columns for stages and cards you drag between them — the Kanban pattern popularised by tools like Jira and Trello. Borrowing a model people already know means sales teams can use the board without training.',
      },
      {
        heading: 'Feel instant, stay correct',
        body: 'A card moves the moment it’s dropped; the change is then confirmed by the API and reconciled with updates from teammates, so the board never drifts from the source of truth.',
      },
    ],
    outcome: 'An in-platform Kanban view of enterprise sales pipelines that sales teams use day to day.',
  },
  {
    slug: 'multi-cart-nextjs-fastapi',
    title: 'Multi-cart on Next.js + FastAPI',
    seoTitle: 'Multi-Cart with Next.js and FastAPI',
    description:
      'Satwik Kanhere built multi-cart on Next.js, TypeScript and FastAPI — several carts of 1,000+ products each, kept fast with optimistic updates.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Full-stack engineer',
    metric: { value: '1,000+', label: 'products per cart' },
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'REST APIs'],
    similarTo: ['Shopify B2B', 'Amazon Business'],
    context:
      'B2B buyers and sales reps build several large orders at once — one per store, season or customer — so a single cart wasn’t enough.',
    built: [
      'Multi-cart functionality on Next.js and TypeScript with FastAPI REST APIs.',
      'Users can create and manage multiple carts holding 1,000+ products each.',
      'Optimistic updates so cart interactions respond immediately.',
    ],
    approach: [
      {
        heading: 'Optimistic by default',
        body: 'Quantity changes and line edits update the UI first and sync in the background, rolling back cleanly if the server disagrees. With 1,000+ lines per cart, waiting on every request would feel broken.',
      },
    ],
    outcome: 'Large B2B orders built across multiple carts without the UI slowing down.',
  },
  {
    slug: 'page-load-65-percent-faster',
    title: '65% faster page loads for 80+ clients',
    seoTitle: '65% Faster Page Loads with CDN Caching',
    description:
      'How Satwik Kanhere reduced page-load time by 65% across 80+ enterprise clients with CDN caching, content hashing and cache-busting on GCP.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Performance',
    metric: { value: '65%', label: 'faster loads, 80+ clients' },
    stack: ['GCP', 'CDN caching', 'Content hashing', 'Cache-busting'],
    similarTo: ['Cloudflare CDN', 'Vercel Edge Network'],
    context: 'Every enterprise client’s storefront paid the cost of slow asset delivery, and stale caches made safe deploys hard.',
    built: [
      'CDN caching for static assets across 80+ enterprise client sites.',
      'Content hashing and cache-busting so assets can be cached for a long time and still update instantly on deploy.',
      'Asset-delivery optimizations on GCP.',
    ],
    approach: [
      {
        heading: 'Cache forever, bust by name',
        body: 'Hashing each file’s contents into its name means the CDN can cache it indefinitely: a new deploy produces new names, so users never see stale code and never re-download unchanged files.',
      },
    ],
    outcome: '65% reduction in page-load time across 80+ enterprise clients.',
  },
  {
    slug: 'ai-web-studio',
    title: 'AI Web Studio',
    seoTitle: 'AI Web Studio — AI Content Platform',
    description:
      'Satwik Kanhere develops features for WizCommerce’s AI Web Studio, a platform for generating videos, images and other AI-driven content.',
    kind: 'Work',
    org: 'WizCommerce',
    year: '2024 — Present',
    role: 'Frontend engineer',
    metric: { value: 'AI', label: 'video & image generation' },
    stack: ['Next.js', 'React', 'TypeScript'],
    similarTo: ['Canva', 'Runway', 'Adobe Firefly'],
    context: 'AI Web Studio lets commerce teams generate videos, images and other content with AI instead of commissioning it.',
    built: [
      'Features for generating and creating videos, images and other AI-driven content.',
      'Translated product requirements into scalable application workflows.',
    ],
    approach: [
      {
        heading: 'Design for slow, uncertain work',
        body: 'Generation takes time and can fail, so workflows have to show progress, survive refreshes and make retrying easy.',
      },
    ],
    outcome: 'Shipping AI content-generation features into one of WizCommerce’s three enterprise products.',
  },
  {
    slug: 'arobix-design-studio',
    title: 'Arobix Design Studio',
    seoTitle: 'Arobix — Multi-Tenant SaaS for Agencies',
    description:
      'Arobix Design Studio by Satwik Kanhere: an AI-powered multi-tenant platform for agencies built with Next.js, Prisma, MySQL, Cloudflare and Sentry.',
    kind: 'Side project',
    org: 'Independent',
    year: 'Side project',
    role: 'Full-stack engineer',
    metric: { value: 'Multi-tenant', label: 'SaaS for agencies' },
    stack: ['Next.js', 'Node.js', 'Prisma', 'MySQL', 'Cloudflare', 'Sentry'],
    similarTo: ['GoHighLevel', 'Webflow', 'ClickFunnels'],
    context: 'Agencies juggle many clients, each needing their own space, pipeline and website.',
    built: [
      'An AI-powered, multi-tenant platform with sub-account creation for each agency client.',
      'Kanban-style lane pipelines, an AI website builder, team invitations and a management dashboard.',
      'Server-side data access, production deployment, monitoring and caching with Cloudflare and Sentry.',
    ],
    approach: [
      {
        heading: 'Tenancy first',
        body: 'Sub-accounts are a first-class concept in the data model, so every query is scoped to the right agency and client from the start.',
      },
    ],
    outcome: 'A deployed, monitored multi-tenant SaaS.',
    link: { label: 'Visit Arobix', href: LINKS.arobix },
  },
  {
    slug: 'flux-ai-code-ide',
    title: 'Flux — AI code IDE in the browser',
    seoTitle: 'Flux — AI Code IDE in the Browser',
    description:
      'Flux by Satwik Kanhere: an AI-powered code IDE that runs in the browser, built with Next.js and WebContainers, with AI code generation and autocomplete.',
    kind: 'Side project',
    org: 'Independent',
    year: 'Side project',
    role: 'Full-stack engineer',
    metric: { value: 'In-browser', label: 'IDE with AI' },
    stack: ['Next.js', 'WebContainers', 'MCP', 'Background jobs'],
    similarTo: ['Cursor', 'StackBlitz', 'Replit'],
    context: 'A code editor that creates, runs and edits projects entirely in the browser, with AI help built in.',
    built: [
      'In-browser project creation and code execution with WebContainers.',
      'AI-assisted code generation and contextual autocomplete.',
      'Background jobs so long-running AI generation never blocks the editor.',
    ],
    approach: [
      {
        heading: 'Never block the editor',
        body: 'AI generation runs as background jobs, so the user can keep typing and running code while longer operations finish independently.',
      },
    ],
    outcome: 'A working browser IDE with AI generation and autocomplete.',
    link: { label: 'Try Flux', href: LINKS.flux },
  },
]

export const getCaseStudy = (slug: string) => WORK.find((w) => w.slug === slug)

/** Up to `n` related case studies: shared stack first, then same organisation. */
export function relatedCaseStudies(slug: string, n = 3) {
  const self = getCaseStudy(slug)
  if (!self) return []
  return WORK.filter((w) => w.slug !== slug)
    .map((w) => ({
      w,
      score: w.stack.filter((s) => self.stack.includes(s)).length * 2 + (w.org === self.org ? 1 : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.w)
}

/** Case study behind each WizCommerce résumé bullet (same order as EXPERIENCE[0].points). */
export const WIZCOMMERCE_POINT_CASES = [
  'php-wordpress-to-nextjs-migration',
  'pim-admin-100k-skus',
  'crm-kanban-board',
  'ag-grid-ssrm-500k-records',
  'multi-cart-nextjs-fastapi',
  'page-load-65-percent-faster',
] as const
