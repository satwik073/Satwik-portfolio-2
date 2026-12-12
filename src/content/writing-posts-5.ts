/**
 * Fifth batch — Next.js platform features (images, caching, proxy, env vars,
 * Docker), Core Web Vitals, CORS with FastAPI and an accessibility checklist.
 */
import type { Post } from './writing'

const D = '2026-12-08'

export const BATCH_5: Post[] = [
  // ───────────────────────── next/image ─────────────────────────
  {
    slug: 'nextjs-image-optimization-next-image',
    title: 'Next.js image optimization with next/image: sizes, preload, formats and remote images',
    seoTitle: 'Next.js Image Optimization: next/image sizes & formats',
    description:
      'How next/image really works: width and height, the sizes prop, preloading the LCP image, AVIF and WebP, remotePatterns and the image cache.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Performance', 'React', 'Core Web Vitals'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Images are usually the heaviest thing on a page and very often the Largest Contentful Paint element. The next/image component fixes most of the common mistakes for you — it resizes, converts to modern formats, lazy-loads and reserves space — but only if you give it the right information. This portfolio uses next/image everywhere and scores 100 for performance on PageSpeed mobile; these are the props and settings that matter.',
      },
      { type: 'h2', id: 'what-it-does', text: 'What next/image does for you' },
      {
        type: 'ul',
        items: [
          'Generates a srcset so the browser can pick a file close to the size it will actually display.',
          'Serves AVIF or WebP when the browser’s Accept header allows it, through the built-in image optimizer.',
          'Lazy-loads images by default, so offscreen images don’t compete with the ones the user can see.',
          'Reserves the image’s box using width and height, which prevents layout shift (CLS) as images load.',
        ],
      },
      {
        type: 'p',
        text: 'For local images, a static import is the easiest path: Next.js reads the dimensions at build time, so you don’t have to type width and height, and you get an optional blurred placeholder for free.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import Image from 'next/image'
import portrait from './portrait.jpg' // width/height read at build time

export function Avatar() {
  return <Image src={portrait} alt="Portrait of Jane Doe" placeholder="blur" className="rounded-full" />
}`,
      },
      { type: 'h2', id: 'sizes', text: 'The sizes prop: the setting most people skip' },
      {
        type: 'p',
        text: 'Without sizes, the browser assumes a responsive image will be as wide as the viewport. On a three-column grid that means a phone or laptop downloads an image roughly three times wider than it needs. The sizes prop tells the browser how wide the image will render at each breakpoint, so it can choose the right candidate from the srcset before CSS has even loaded.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// A card image: full width on phones, half on tablets, a third on desktop
<div className="relative aspect-[4/3]">
  <Image
    src={product.imageUrl}
    alt={product.name}
    fill
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
    className="object-cover"
  />
</div>`,
      },
      {
        type: 'p',
        text: 'Use fill when the container decides the size (cards, heroes, galleries) and give the parent position: relative plus a fixed aspect ratio. Use width and height when the image has an intrinsic size, such as a logo. In both cases sizes should describe the rendered width, not the file’s width.',
      },
      { type: 'h2', id: 'preload', text: 'Load the LCP image early: preload, not priority' },
      {
        type: 'p',
        text: 'Lazy loading is right for most images and wrong for the hero. If your LCP element is an image, it should start downloading as early as possible. Older tutorials use the priority prop for this; starting with Next.js 16, priority is deprecated in favour of preload, which inserts a preload link in the document head. The docs also point out that in many cases loading="eager" or fetchPriority="high" is enough on its own.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// Exactly one above-the-fold hero image
<Image src={hero} alt="Dashboard overview" preload sizes="100vw" />

// Or let the browser prioritise it without a <link rel="preload">
<Image src={hero} alt="Dashboard overview" loading="eager" fetchPriority="high" sizes="100vw" />`,
      },
      {
        type: 'note',
        text: 'Don’t preload several images “just in case”. Preloading competes for bandwidth with your CSS and fonts; mark only the one image that is actually the LCP element at the viewport you care about most.',
      },
      { type: 'h2', id: 'config', text: 'Formats, qualities and remote images in next.config' },
      {
        type: 'p',
        text: 'By default the optimizer serves WebP. Adding AVIF usually produces smaller files at the cost of slower first encodes, and every format is cached separately. Remote images must be allowed explicitly with remotePatterns — anything that doesn’t match returns a 400 — and in Next.js 16 the list of allowed quality values is part of the config too.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// next.config.ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'], // first supported match wins
    qualities: [60, 75],                   // the only quality values the optimizer will accept
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.example.com', pathname: '/products/**' },
    ],
    minimumCacheTTL: 2678400, // cache optimized images for 31 days
  },
}

export default config`,
      },
      {
        type: 'p',
        text: 'Keep remotePatterns as narrow as you can: an open pattern lets anyone use your server to resize arbitrary images. If your images already live on a CDN that does its own resizing, a custom loader can hand that job to the CDN instead of the Next.js server.',
      },
      { type: 'h2', id: 'mistakes', text: 'Common mistakes to check for' },
      {
        type: 'ul',
        items: [
          'Missing sizes on fill or responsive images — the most common cause of oversized downloads.',
          'A fill image whose parent has no height, so it collapses to zero or jumps when it loads.',
          'Decorative images with descriptive alt text (use alt="" so screen readers skip them).',
          'Using next/image for tiny SVG icons; inline SVG or a plain img is simpler.',
          'Preloading or eager-loading below-the-fold images.',
        ],
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'ul',
        items: [
          'Statically import local images; set width and height or fill for everything else.',
          'Always write a sizes value that matches your layout.',
          'Preload (or eager-load with high fetch priority) exactly one LCP image.',
          'Configure formats, qualities and narrow remotePatterns in next.config.',
        ],
      },
    ],
  },

  // ───────────────────────── Caching & revalidation ─────────────────────────
  {
    slug: 'nextjs-caching-revalidation-app-router',
    title: 'Caching and revalidation in the Next.js App Router: static rendering, revalidate, revalidatePath and revalidateTag',
    seoTitle: 'Next.js revalidate: revalidatePath, revalidateTag and ISR',
    description:
      'How revalidate works in the Next.js App Router: time-based ISR, on-demand revalidatePath and revalidateTag, and static vs dynamic rendering, with code.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Performance', 'React', 'Caching'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Most confusion about Next.js caching comes from mixing up three questions: is this route rendered at build time or per request, how long can its data be reused, and how do I throw it away when something changes? Answer them separately and the App Router becomes predictable. This guide covers the stable concepts — static and dynamic rendering, time-based revalidation and on-demand revalidation — that apply whichever caching model your project uses.',
      },
      {
        type: 'note',
        text: 'Next.js 16 introduced Cache Components (the cacheComponents flag) with the "use cache" directive, cacheLife and cacheTag. This article focuses on the route-level model, which is what you have when that flag is off. The ideas — stale data, tags and paths — carry over.',
      },
      { type: 'h2', id: 'static-vs-dynamic', text: 'Static vs dynamic rendering' },
      {
        type: 'p',
        text: 'A static route is rendered once, at build time or on first request, and the HTML is reused for every visitor. A dynamic route is rendered on every request. Next.js decides per route: if rendering touches a request-time API such as cookies(), headers() or searchParams, or fetches data with cache: \'no-store\', the route becomes dynamic. Otherwise it can be prerendered.',
      },
      {
        type: 'p',
        text: 'Static is the fast default for content that’s the same for everyone. This portfolio is fully statically rendered for exactly that reason: every page is HTML on a CDN before anyone asks for it. The build output marks each route, so check it after a change — one stray cookies() call in a shared layout can make a whole section dynamic.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/blog/[slug]/page.tsx — prerender every post at build time
export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

// Fail the build instead of silently going dynamic
export const dynamic = 'error'`,
      },
      { type: 'h2', id: 'time-based', text: 'Time-based revalidation with revalidate' },
      {
        type: 'p',
        text: 'Some static pages show data that changes, but not every second — a product listing, a docs page, a pricing table. Time-based revalidation (incremental static regeneration) keeps the page static and refreshes it in the background once it is older than a given number of seconds. The visitor who triggers the refresh still gets the cached version; the next one gets the new page.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// Route level: regenerate this page at most once an hour
export const revalidate = 3600 // must be a literal, not 60 * 60

// Request level: cache one fetch for ten minutes and tag it
const products = await fetch('https://api.example.com/products', {
  next: { revalidate: 600, tags: ['products'] },
}).then((r) => r.json())`,
      },
      {
        type: 'p',
        text: 'The lowest revalidate across a route’s layouts, pages and fetches wins, so a short value deep in the tree makes the whole route refresh that often. Setting revalidate = 0 forces dynamic rendering.',
      },
      { type: 'h2', id: 'on-demand', text: 'On-demand revalidation: revalidatePath and revalidateTag' },
      {
        type: 'p',
        text: 'Timers are a guess. When you know exactly when data changed — an editor hits Save, a webhook fires — invalidate it then. Both functions come from next/cache and run on the server, in a Server Action or a Route Handler.',
      },
      {
        type: 'ul',
        items: [
          'revalidatePath(\'/blog\') invalidates the cached output for a route. Pass a dynamic pattern plus a type to cover every matching page, e.g. revalidatePath(\'/blog/[slug]\', \'page\').',
          'revalidateTag(\'products\', \'max\') invalidates every cached fetch tagged products, on whatever pages use it. In Next.js 16 the second argument is a cache-life profile; \'max\' serves stale content while fresh data loads in the background. The one-argument form is deprecated.',
        ],
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// app/api/revalidate/route.ts — called by a CMS webhook
import { revalidatePath, revalidateTag } from 'next/cache'
import type { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  if (req.headers.get('x-webhook-secret') !== process.env.REVALIDATE_SECRET) {
    return Response.json({ ok: false }, { status: 401 })
  }
  const { type, slug } = await req.json()

  if (type === 'product') revalidateTag('products', 'max') // every page showing products
  if (type === 'post') revalidatePath(\`/blog/\${slug}\`)   // one specific page

  return Response.json({ ok: true })
}`,
      },
      {
        type: 'p',
        text: 'Tags scale better than paths. A product appears on the listing page, its own page, search results and maybe the homepage; tagging the data once means you don’t have to remember every URL that renders it.',
      },
      { type: 'h2', id: 'cdn', text: 'How this relates to CDN caching' },
      {
        type: 'p',
        text: 'The Next.js cache decides when HTML and data are regenerated. CDN and browser caching decide how long a response sits at the edge or on the device. They interact through Cache-Control headers, which I covered separately in the article on Cache-Control headers on Vercel. At WizCommerce, cutting page-load time by 65% across 80+ client sites came from getting that outer layer right — content-hashed assets that can be cached forever, and short-lived HTML.',
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'ul',
        items: [
          'Default to static rendering; check the build output for routes that went dynamic by accident.',
          'Use revalidate when “a few minutes old” is acceptable.',
          'Use revalidateTag for data shown in many places, revalidatePath for one route.',
          'Protect revalidation endpoints with a secret and call them from webhooks, not timers.',
        ],
      },
    ],
  },

  // ───────────────────────── Proxy (formerly middleware) ─────────────────────────
  {
    slug: 'nextjs-proxy-middleware-guide',
    title: 'Next.js 16 proxy (formerly middleware): redirects, rewrites and auth checks',
    seoTitle: 'Next.js proxy.ts (formerly middleware.ts): Complete Guide',
    description:
      'Next.js 16 renamed middleware.ts to proxy.ts. How to migrate in minutes, then use matchers, redirects, rewrites and auth checks the right way, with code.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Authentication', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'If you’ve used Next.js for a while, you know middleware.ts: a single function that runs before a request reaches your routes. In Next.js 16 that file convention was renamed to proxy.ts and the exported function to proxy. The functionality is the same; the new name is meant to make its role clearer — a network boundary in front of your app, not Express-style middleware you chain business logic through.',
      },
      { type: 'h2', id: 'rename', text: 'middleware.ts vs proxy.ts' },
      {
        type: 'ul',
        items: [
          'Next.js 15 and earlier: middleware.ts at the project root (or in src), exporting a function named middleware.',
          'Next.js 16: proxy.ts in the same place, exporting a function named proxy (or a default export). The middleware convention is deprecated.',
          'Proxy runs on the Node.js runtime by default, and the runtime segment option is not allowed in the file.',
          'Related config was renamed too, e.g. skipMiddlewareUrlNormalize is now skipProxyUrlNormalize.',
        ],
      },
      {
        type: 'p',
        text: 'There is an official codemod that renames the file and the function for you: npx @next/codemod@canary middleware-to-proxy . — run it on a clean working tree and review the diff.',
      },
      { type: 'h2', id: 'basics', text: 'The shape of a proxy file' },
      {
        type: 'p',
        text: 'Proxy sits early in the request pipeline: after headers and redirects from next.config, and before rewrites, filesystem routes and dynamic routes are matched. That ordering is why it is good at deciding where a request should go, and why it should not try to do the work of the route itself.',
      },
      {
        type: 'p',
        text: 'A proxy function receives a NextRequest and returns a response: continue with NextResponse.next(), send the browser elsewhere with NextResponse.redirect(), or serve a different route under the same URL with NextResponse.rewrite(). The matcher in config limits which paths invoke it — keep it tight, because proxy runs on every matching request, including prefetches.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// proxy.ts (Next.js 16) — previously middleware.ts with export function middleware()
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Redirect: the URL in the address bar changes
  if (pathname === '/docs') {
    return NextResponse.redirect(new URL('/docs/getting-started', request.url), 308)
  }

  // Rewrite: the URL stays, different content is served
  const variant = request.cookies.get('pricing-variant')?.value
  if (pathname === '/pricing' && variant === 'b') {
    return NextResponse.rewrite(new URL('/pricing-b', request.url))
  }

  return NextResponse.next()
}

export const config = {
  // Skip static files, images and API routes
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}`,
      },
      {
        type: 'note',
        text: 'For fixed redirects that don’t depend on the request (old blog URLs, renamed pages), use the redirects option in next.config instead. It is simpler, declarative and doesn’t run code on every request.',
      },
      { type: 'h2', id: 'auth', text: 'Auth checks: optimistic, not authoritative' },
      {
        type: 'p',
        text: 'The most popular use of proxy is sending signed-out users to the login page. The Next.js docs are explicit that this should be an optimistic check — read a cookie and redirect quickly — not your actual authorization. Proxy is not meant for slow data fetching, and a matcher change or a request that takes another path can skip it. The real check belongs next to the data: in the Server Component, Server Action or Route Handler that reads or writes it.',
      },
      {
        type: 'p',
        text: 'In practice that means proxy only looks at whether a session cookie exists, or at most verifies a signed token without a network call. Anything that needs a database lookup — is this session revoked, does this user belong to this organisation — happens in the route, where you also have the data to make the decision correctly.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// proxy.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PROTECTED = ['/dashboard', '/settings']

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const isProtected = PROTECTED.some((p) => pathname.startsWith(p))
  const hasSession = request.cookies.has('session') // presence only — no DB call here

  if (isProtected && !hasSession) {
    const login = new URL('/login', request.url)
    login.searchParams.set('next', pathname + search)
    return NextResponse.redirect(login)
  }
  return NextResponse.next()
}

export const config = { matcher: ['/dashboard/:path*', '/settings/:path*'] }

// app/dashboard/page.tsx — the authoritative check
// const user = await getCurrentUser()   // verifies the session properly
// if (!user) redirect('/login')`,
      },
      { type: 'h2', id: 'headers', text: 'Passing data on with headers' },
      {
        type: 'p',
        text: 'This also explains a common surprise: a module-level variable you set in proxy is not visible in your pages. Depending on how you deploy, proxy can run in a different process or even a different location from the code that renders the page, so shared globals are not a reliable channel.',
      },
      {
        type: 'p',
        text: 'Proxy can’t hand objects to your pages, because it may run separately from your render code. Communicate through the request instead: set a header, cookie or rewrite the URL. To add a request header for downstream routes, clone the headers and pass them to NextResponse.next({ request: { headers } }).',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `export function proxy(request: NextRequest) {
  const headers = new Headers(request.headers)
  headers.set('x-request-id', crypto.randomUUID())
  return NextResponse.next({ request: { headers } })
}`,
      },
      { type: 'h2', id: 'pitfalls', text: 'Pitfalls' },
      {
        type: 'ul',
        items: [
          'A broad matcher that runs proxy for every image and script request.',
          'Expecting a header set in proxy to personalise a static page — reading it with headers() makes that page dynamic. Rewriting to separate static routes keeps them static.',
          'Database or API calls in proxy; they add latency to every matched request.',
          'Redirect loops: make sure /login itself isn’t matched by the protected rule.',
        ],
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'ul',
        items: [
          'On Next.js 16, rename middleware.ts to proxy.ts and the function to proxy (or run the codemod).',
          'Use next.config redirects for static rules and proxy only when you need request data.',
          'Treat auth in proxy as a fast redirect, and verify the user again where the data is read.',
          'Keep the matcher narrow and the function fast.',
        ],
      },
    ],
  },

  // ───────────────────────── Core Web Vitals ─────────────────────────
  {
    slug: 'core-web-vitals-lcp-inp-cls-react',
    title: 'Core Web Vitals for React developers: LCP, INP and CLS and how to fix each',
    seoTitle: 'Core Web Vitals in React: Fix LCP, INP and CLS',
    description:
      'What LCP, INP and CLS measure, how to record them from real users with web-vitals, and the React and Next.js fixes that move each metric.',
    published: D,
    updated: D,
    tags: ['Performance', 'React', 'Next.js', 'Core Web Vitals'],
    relatedCase: 'page-load-65-percent-faster',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Core Web Vitals are three numbers Google uses to describe how a page feels: how fast the main content appears, how quickly the page responds to input, and how much it jumps around. They’re measured from real Chrome users and judged at the 75th percentile. This portfolio sits at an LCP of 0.9 s and a CLS of 0.001 on PageSpeed mobile; I covered the full set of changes in a separate article. Here I want to focus on what each metric means for a React app and the fix that usually moves it.',
      },
      { type: 'h2', id: 'thresholds', text: 'The three metrics and their thresholds' },
      {
        type: 'ul',
        items: [
          'LCP (Largest Contentful Paint): when the biggest image or text block in the viewport finishes rendering. Good is 2.5 s or less.',
          'INP (Interaction to Next Paint): the latency from a click, tap or key press to the next frame, taken from close to the slowest interaction on the page. Good is 200 ms or less. It replaced FID in 2024.',
          'CLS (Cumulative Layout Shift): how much visible content moves unexpectedly. Good is 0.1 or less.',
        ],
      },
      { type: 'h2', id: 'measure', text: 'Measure field data, not just Lighthouse' },
      {
        type: 'p',
        text: 'Lighthouse is a lab test on one simulated device. It can’t measure INP at all, because nobody clicks anything. Record the metrics from real sessions with the web-vitals library — or, in Next.js, the useReportWebVitals hook, which wraps it — and send them to your analytics.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/web-vitals.tsx — rendered once from the root layout
'use client'
import { useReportWebVitals } from 'next/web-vitals'

export function WebVitals() {
  useReportWebVitals((metric) => {
    // metric.name: 'LCP' | 'INP' | 'CLS' | 'FCP' | 'TTFB'
    const body = JSON.stringify({ name: metric.name, value: metric.value, rating: metric.rating, id: metric.id })
    navigator.sendBeacon?.('/api/vitals', body)
  })
  return null
}

// Outside Next.js: import { onLCP, onINP, onCLS } from 'web-vitals'
// onINP((m) => console.log(m.value, m.attribution))  // attribution build: 'web-vitals/attribution'`,
      },
      { type: 'h2', id: 'lcp', text: 'Fixing LCP' },
      {
        type: 'p',
        text: 'A slow LCP is usually one of four things: a slow server response, render-blocking CSS or fonts, a late-discovered hero image, or content that only appears after client-side JavaScript runs. React apps are especially prone to the last one — a spinner while useEffect fetches the headline means LCP waits for the whole bundle.',
      },
      {
        type: 'ul',
        items: [
          'Render the LCP content on the server (Server Components, static rendering) so it’s in the initial HTML.',
          'Make the LCP image discoverable and early: next/image with preload, or fetchPriority="high".',
          'Self-host fonts with next/font so there’s no extra round trip to a font CDN.',
          'Don’t fade in the hero from opacity: 0 with a JavaScript animation — it delays the paint that counts.',
          'Cache HTML and hashed assets at the edge to cut time to first byte.',
        ],
      },
      { type: 'h2', id: 'inp', text: 'Fixing INP' },
      {
        type: 'p',
        text: 'INP is about the main thread. When a click triggers a large synchronous re-render, the browser can’t paint until React finishes. The fixes are to do less work per interaction and to let urgent updates paint first. React’s useTransition marks an update as non-urgent so the input stays responsive while the expensive part renders.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useState, useTransition } from 'react'

export function ProductFilter({ products }: { products: Product[] }) {
  const [query, setQuery] = useState('')
  const [filtered, setFiltered] = useState(products)
  const [isPending, startTransition] = useTransition()

  return (
    <>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value) // urgent: the input updates immediately
          startTransition(() => {
            // non-urgent: React can interrupt this render
            setFiltered(products.filter((p) => p.name.toLowerCase().includes(e.target.value.toLowerCase())))
          })
        }}
      />
      <ProductGrid products={filtered} dimmed={isPending} />
    </>
  )
}`,
      },
      {
        type: 'ul',
        items: [
          'Virtualize long lists so a state change re-renders dozens of rows, not thousands.',
          'Memoize expensive children (memo, useMemo) only where profiling shows wasted renders.',
          'Move heavy third-party scripts off the critical path with next/script strategy="lazyOnload".',
          'Debounce work tied to typing, and split long tasks so the browser can paint between chunks.',
        ],
      },
      { type: 'h2', id: 'cls', text: 'Fixing CLS' },
      {
        type: 'p',
        text: 'Layout shift happens when the browser has to move content it has already painted, usually because something above it arrived late or changed size. The fix is almost always to tell the browser in advance how much space each element will take.',
      },
      {
        type: 'ul',
        items: [
          'Give every image, video and iframe dimensions or an aspect-ratio box; next/image does this when you pass width and height or fill.',
          'Use next/font, which applies a size-adjusted fallback font so text doesn’t reflow when the web font arrives.',
          'Reserve space for content that loads later — banners, ads, embeds, “recommended” rows — with a min-height or skeleton of the same size.',
          'Animate with transform and opacity rather than top, height or margin.',
          'Avoid hydration mismatches that render one layout on the server and another on the client.',
        ],
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'note',
        text: 'Measure with web-vitals in production, then fix one metric at a time: LCP by getting content into the HTML early, INP by keeping interactions cheap and transitions non-urgent, CLS by reserving space for everything that loads late.',
      },
    ],
  },

  // ───────────────────────── Docker ─────────────────────────
  {
    slug: 'dockerize-nextjs-standalone-output',
    title: 'Dockerize a Next.js app with standalone output and a multi-stage Dockerfile',
    seoTitle: 'Dockerize Next.js: Standalone Output + Multi-Stage Build',
    description:
      'Build a small production Docker image for Next.js with output: \'standalone\', a multi-stage Dockerfile, a non-root user and correct static files.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Docker', 'DevOps'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Vercel is the easiest place to run Next.js, but plenty of teams deploy to their own infrastructure — Cloud Run, Kubernetes, ECS or a plain VM. The naive Dockerfile copies the whole project, runs npm install and starts next start, which ships your entire node_modules and dev dependencies. Next.js has a built-in option that produces a much smaller, self-contained server, and a multi-stage Dockerfile makes it easy to use.',
      },
      { type: 'h2', id: 'standalone', text: 'What output: standalone does' },
      {
        type: 'p',
        text: 'With output set to standalone, next build traces which files each route actually imports and copies only those — including only the needed parts of node_modules — into .next/standalone, along with a minimal server.js. You run that with node server.js; no npm install in production.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// next.config.ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  output: 'standalone',
}

export default config`,
      },
      {
        type: 'p',
        text: 'One detail trips almost everyone up: the standalone folder does not include public or .next/static, because those are ideally served by a CDN. If you want server.js to serve them, copy them into the standalone folder yourself. Forget this and the app starts but every image, font and JavaScript chunk returns a 404.',
      },
      { type: 'h2', id: 'dockerfile', text: 'A multi-stage Dockerfile' },
      {
        type: 'p',
        text: 'Order matters for layer caching. Copying only package.json and the lockfile before installing means Docker can reuse the dependency layer on every build where dependencies didn’t change, which is most of them. Only the build stage reruns when your source code changes.',
      },
      {
        type: 'p',
        text: 'Three stages keep the final image lean: one installs dependencies, one builds, and the last contains only the standalone output and static files. Build tools and source code never reach the runtime image.',
      },
      {
        type: 'code',
        lang: 'dockerfile',
        code: `# syntax=docker/dockerfile:1

# 1) Install dependencies (cached until the lockfile changes)
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2) Build the app
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# 3) Minimal runtime image
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
CMD ["node", "server.js"]`,
      },
      {
        type: 'ul',
        items: [
          'HOSTNAME=0.0.0.0 makes the server listen on all interfaces; without it the container may not be reachable from outside.',
          'Running as a non-root user limits the damage if the process is ever compromised.',
          'Alpine images use musl; if a native dependency fails, try adding libc6-compat or switch to a node:22-slim base.',
          'Swap npm ci for pnpm or yarn equivalents if that’s your package manager, and copy the matching lockfile.',
        ],
      },
      { type: 'h2', id: 'dockerignore', text: 'A .dockerignore keeps builds fast and clean' },
      {
        type: 'p',
        text: 'COPY . . sends the whole directory to the Docker daemon. Without a .dockerignore that includes your local node_modules, previous .next output and possibly .env files — slow at best, a leaked secret at worst.',
      },
      {
        type: 'code',
        lang: 'text',
        code: `node_modules
.next
.git
.env*
!.env.example
Dockerfile
.dockerignore
npm-debug.log*`,
      },
      { type: 'h2', id: 'env', text: 'Environment variables: build time vs run time' },
      {
        type: 'p',
        text: 'This is the subtle part of containerizing Next.js. Variables prefixed with NEXT_PUBLIC_ are inlined into the JavaScript bundle during next build. If you build one image and promote it from staging to production, the browser code keeps the staging values. Server-only variables, read in Server Components or Route Handlers of dynamically rendered routes, are read when the code runs, so you can pass them with docker run -e or your platform’s secrets.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `# NEXT_PUBLIC_ values must exist at build time (the ARG in the builder stage)
docker build --build-arg NEXT_PUBLIC_API_URL=https://api.example.com -t my-next-app .

# Server-only secrets are supplied at run time
docker run -p 3000:3000 -e DATABASE_URL="$DATABASE_URL" my-next-app`,
      },
      {
        type: 'note',
        text: 'Never bake secrets into the image with ENV or COPY .env. Anyone who can pull the image can read every layer.',
      },
      {
        type: 'p',
        text: 'Remember that statically rendered pages are generated during next build too. If such a page reads a server-side variable, it reads the value present in the builder stage, not the one you pass to docker run. Routes that must see run-time values need to render dynamically.',
      },
      { type: 'h2', id: 'caching-assets', text: 'Serving static assets well' },
      {
        type: 'p',
        text: 'Files in .next/static have content hashes in their names, so they can be cached for a year with an immutable header. In my work at WizCommerce, content hashing and long-lived CDN caching on GCP were a large part of cutting page-load time by 65% across 80+ client sites. If you put a CDN in front of the container, let it cache /_next/static aggressively and keep HTML short-lived.',
      },
      {
        type: 'p',
        text: 'If you run several replicas, also think about the incremental cache. By default each container keeps its own copy of regenerated pages on its filesystem, so replicas can briefly serve different versions after a revalidation. That is often acceptable; if it isn’t, Next.js supports a custom cache handler backed by shared storage.',
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'ul',
        items: [
          'Set output: \'standalone\' and run node server.js instead of next start.',
          'Copy public and .next/static into the runtime image — they aren’t included automatically.',
          'Use a multi-stage build, a non-root user, HOSTNAME=0.0.0.0 and a .dockerignore.',
          'Pass NEXT_PUBLIC_ values at build time and secrets at run time.',
        ],
      },
    ],
  },

  // ───────────────────────── CORS FastAPI + Next.js ─────────────────────────
  {
    slug: 'fastapi-cors-nextjs-frontend',
    title: 'CORS between a Next.js frontend and a FastAPI backend, explained and fixed',
    seoTitle: 'FastAPI CORS: Fix Errors with CORSMiddleware (Next.js)',
    description:
      'Fix FastAPI CORS errors: why browsers block calls from Next.js, how to configure CORSMiddleware with cookies, and when a rewrite avoids CORS entirely.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Next.js', 'Python', 'Security'],
    relatedCase: 'multi-cart-nextjs-fastapi',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Almost every project that pairs a Next.js frontend with a FastAPI backend hits the same wall on day one: the API works in curl and in the FastAPI docs page, but the browser console says the request was blocked by CORS policy. I build Next.js and FastAPI features at WizCommerce, and the fix is short once you understand what the browser is actually checking.',
      },
      { type: 'h2', id: 'what-is-cors', text: 'What CORS actually is' },
      {
        type: 'p',
        text: 'An origin is the scheme, host and port together. http://localhost:3000 and http://localhost:8000 are different origins, as are app.example.com and api.example.com. By default the browser won’t let JavaScript on one origin read responses from another. CORS (Cross-Origin Resource Sharing) is how the server opts in: it sends Access-Control-Allow-* headers saying which origins, methods and headers it accepts.',
      },
      {
        type: 'ul',
        items: [
          'CORS is enforced by the browser. curl, Postman and server-to-server calls ignore it — which is why “it works in Postman” tells you nothing.',
          'Requests from Next.js Server Components, Server Actions and Route Handlers run on the server, so they never hit CORS. Only client-side fetches do.',
          'Requests with a JSON body, an Authorization header or methods like PUT and DELETE trigger a preflight OPTIONS request first. If the preflight fails, the real request is never sent.',
        ],
      },
      { type: 'h2', id: 'middleware', text: 'Configuring CORSMiddleware in FastAPI' },
      {
        type: 'p',
        text: 'Read the origins from configuration rather than hard-coding them, so local development, staging and production can each allow their own frontend without a code change. Resist the temptation to use ["*"] to make the error go away: it allows any website to call your API from a visitor’s browser, and it stops working the moment you need cookies.',
      },
      {
        type: 'p',
        text: 'FastAPI ships Starlette’s CORSMiddleware. Add it once, near app creation, with an explicit list of the frontends allowed to call you.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `# main.py
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,                 # exact origins, no trailing slash
    allow_credentials=True,                # needed for cookies
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type"],
    max_age=600,                           # let browsers cache the preflight for 10 minutes
)

@app.get("/carts")
def list_carts():
    return [{"id": 1, "name": "Default"}]`,
      },
      {
        type: 'p',
        text: 'Origins must match exactly what the browser sends: https://www.example.com is not https://example.com, and a trailing slash will never match. For preview deployments with changing subdomains, allow_origin_regex lets you match a pattern instead of listing each one — anchor it carefully so it can’t match an attacker’s domain.',
      },
      { type: 'h2', id: 'credentials', text: 'Cookies and credentials' },
      {
        type: 'p',
        text: 'If your API authenticates with cookies, both sides must opt in. The frontend has to send credentials, and the server must return Access-Control-Allow-Credentials: true with a specific origin — browsers reject a wildcard * origin on credentialed requests. Cookies also need suitable SameSite and Secure attributes to be sent cross-site.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// Client Component in Next.js
const res = await fetch(\`\${process.env.NEXT_PUBLIC_API_URL}/carts\`, {
  method: 'POST',
  credentials: 'include', // send and accept cookies cross-origin
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Wholesale order' }),
})`,
      },
      { type: 'h2', id: 'rewrite', text: 'Sidestep CORS with a Next.js rewrite' },
      {
        type: 'p',
        text: 'Often the cleanest fix is to make the browser talk to one origin. A rewrite in next.config forwards /api/* from the Next.js server to FastAPI, so the browser only ever sees same-origin requests and cookies stay first-party. The trade-off is an extra hop through the Next.js server.',
      },
      {
        type: 'p',
        text: 'This works well when the frontend and API are deployed together or on the same private network. API_ORIGIN can then point at an internal address that is never exposed to the browser. If other clients — a mobile app, partners — also call the API directly, you still need CORS for any browser-based ones, but your own frontend no longer depends on it.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// next.config.ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  async rewrites() {
    return [{ source: '/api/:path*', destination: \`\${process.env.API_ORIGIN}/:path*\` }]
  },
}

export default config

// The client now calls fetch('/api/carts') — same origin, no CORS headers needed`,
      },
      { type: 'h2', id: 'debugging', text: 'Debugging CORS errors' },
      {
        type: 'ul',
        items: [
          'Open the Network tab and look at the OPTIONS request first. A 405 or missing Access-Control-Allow-Origin there is the real problem.',
          'Check that the origin in the request header matches your allow list character for character.',
          'A “CORS error” on a request that returned 500 is often a server crash: error responses from an unhandled exception may not carry CORS headers, so the browser hides the real error. Check the FastAPI logs.',
          'Make sure CORSMiddleware is added before the app starts serving and that no proxy in front strips the headers.',
        ],
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'note',
        text: 'List exact origins in CORSMiddleware, enable allow_credentials only when you use cookies (and never with *), cache preflights with max_age — or route client calls through a Next.js rewrite so there is no cross-origin request at all.',
      },
    ],
  },

  // ───────────────────────── Environment variables ─────────────────────────
  {
    slug: 'nextjs-environment-variables-secrets',
    title: 'Environment variables in Next.js: NEXT_PUBLIC_, server-only values and keeping secrets safe',
    seoTitle: 'Next.js Environment Variables: NEXT_PUBLIC_ vs Server',
    description:
      'How Next.js loads .env files, what NEXT_PUBLIC_ really does at build time, and how to keep API keys and secrets out of the browser bundle.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Security', 'React', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Environment variables look simple in Next.js until a secret shows up in a JavaScript bundle, or a value changes in production and the browser keeps using the old one. Both come from the same detail: Next.js runs your code in two places, and only one of them can read process.env at run time.',
      },
      { type: 'h2', id: 'load-order', text: 'How .env files are loaded' },
      {
        type: 'p',
        text: 'Next.js loads .env files automatically. For each variable it checks these sources in order and stops at the first match:',
      },
      {
        type: 'ul',
        items: [
          'process.env — values set by your shell, CI or hosting platform always win.',
          '.env.$(NODE_ENV).local, e.g. .env.production.local.',
          '.env.local (skipped when NODE_ENV is test, so tests are reproducible).',
          '.env.$(NODE_ENV), e.g. .env.development.',
          '.env.',
        ],
      },
      {
        type: 'p',
        text: 'Commit .env and .env.development with safe defaults if you like; keep anything ending in .local out of git. A .env.example with every key and no real values is the friendliest way to document what the app needs.',
      },
      { type: 'h2', id: 'next-public', text: 'What NEXT_PUBLIC_ actually does' },
      {
        type: 'p',
        text: 'By default, environment variables are only available on the server. Prefixing one with NEXT_PUBLIC_ tells the compiler to replace every process.env.NEXT_PUBLIC_X reference with the literal value during next build. It isn’t read at run time — the string is baked into the JavaScript files.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// Inlined at build time: works in Client Components
const apiUrl = process.env.NEXT_PUBLIC_API_URL

// NOT inlined: dynamic lookups are left as-is and are undefined in the browser
const key = 'NEXT_PUBLIC_API_URL'
const broken = process.env[key]
const { NEXT_PUBLIC_API_URL } = process.env // destructuring isn’t inlined either`,
      },
      {
        type: 'ul',
        items: [
          'Anything with NEXT_PUBLIC_ is public. Treat it like text you’d paste on the homepage.',
          'Values are frozen at build time. Building one Docker image and deploying it to several environments means every environment gets the build’s values.',
          'Changing a NEXT_PUBLIC_ value requires a rebuild, not just a restart.',
        ],
      },
      { type: 'h2', id: 'server-only', text: 'Keeping secrets on the server' },
      {
        type: 'p',
        text: 'Database URLs, API keys and signing secrets should have no prefix and only be read in server code: Server Components, Server Actions, Route Handlers and proxy. A variable without the prefix is simply undefined in the browser, but the more serious risk is a module that reads a secret being imported into a Client Component by accident. The server-only package turns that mistake into a build error.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// lib/env.server.ts
import 'server-only' // importing this file from a Client Component fails the build

function required(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(\`Missing environment variable: \${name}\`)
  return value
}

export const env = {
  databaseUrl: required('DATABASE_URL'),
  stripeSecretKey: required('STRIPE_SECRET_KEY'),
  revalidateSecret: required('REVALIDATE_SECRET'),
}`,
      },
      {
        type: 'p',
        text: 'Failing fast on a missing value is worth it: an error at startup or build is much easier to debug than an undefined API key surfacing as a confusing 401 deep inside a request. Libraries such as Zod can add type validation on top of the same idea.',
      },
      { type: 'h2', id: 'passing-down', text: 'Passing only what the client needs' },
      {
        type: 'p',
        text: 'When a Client Component needs data derived from a secret, do the secret work on the server and pass down the result, never the key. Props passed from a Server Component to a Client Component are serialized into the page, so anything you pass is visible in the HTML.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/checkout/page.tsx (Server Component)
import { env } from '@/lib/env.server'
import { CheckoutForm } from './checkout-form' // 'use client'

export default async function CheckoutPage() {
  const intent = await createPaymentIntent(env.stripeSecretKey) // secret stays here
  return <CheckoutForm clientSecret={intent.client_secret} />   // only the safe value goes down
}`,
      },
      { type: 'h2', id: 'runtime-config', text: 'Runtime values for the browser' },
      {
        type: 'p',
        text: 'This matters most for container deployments, where the same image moves from staging to production. A public API URL, an analytics site ID or a feature flag baked in with NEXT_PUBLIC_ will point every environment at whatever was set when the image was built.',
      },
      {
        type: 'p',
        text: 'If the browser needs a value that differs per environment but you want one build, don’t use NEXT_PUBLIC_. Read the variable on the server at request time — in a dynamically rendered layout or a small Route Handler that returns public config — and pass it to the client from there.',
      },
      {
        type: 'p',
        text: 'Whichever route you choose, return only values that are safe to show the world. A config endpoint is public by definition, so it is the wrong place for anything you would not put in NEXT_PUBLIC_.',
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'ul',
        items: [
          'No prefix means server-only; NEXT_PUBLIC_ means public and fixed at build time.',
          'Reference public variables as literal process.env.NEXT_PUBLIC_X, never dynamically.',
          'Put secrets in a module that imports server-only and validates on load.',
          'Keep .env*.local out of git and document keys in .env.example.',
          'If a secret ever reached a client bundle, rotate it — removing it from the code isn’t enough.',
        ],
      },
    ],
  },

  // ───────────────────────── Accessibility checklist ─────────────────────────
  {
    slug: 'react-web-accessibility-checklist',
    title: 'A practical web accessibility checklist for React developers',
    seoTitle: 'React Accessibility Checklist: Practical a11y Guide',
    description:
      'A practical accessibility checklist for React apps: semantic HTML, labels, keyboard focus, contrast, reduced motion, live regions and testing.',
    published: D,
    updated: D,
    tags: ['Accessibility', 'React', 'Next.js', 'Frontend'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Accessibility work in React is mostly not about ARIA tricks. It’s about using the HTML elements that already do the right thing, keeping keyboard focus where people expect it, and not breaking what browsers give you for free. This portfolio scores 100 for accessibility on PageSpeed and ships an accessibility menu — text size, high contrast, underlined links, a readable font, text spacing, stopping animations and grayscale — but an automated score is only a starting point. This is the checklist I work through on every component.',
      },
      { type: 'h2', id: 'semantics', text: '1. Semantic HTML first' },
      {
        type: 'ul',
        items: [
          'Use button for actions and a (or next/link) for navigation. A div with onClick isn’t focusable, doesn’t respond to Enter or Space, and isn’t announced as a button.',
          'Use landmarks — header, nav, main, footer — so screen reader users can jump between regions.',
          'One h1 per page, and headings that don’t skip levels for visual reasons. Style with CSS, not heading level.',
          'Use real lists, tables and fieldsets for lists, tabular data and grouped form controls.',
        ],
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// Bad: looks like a button, isn’t one
<div className="btn" onClick={save}>Save</div>

// Good: keyboard, focus and screen reader support for free
<button type="button" className="btn" onClick={save}>Save</button>

// Good: icon-only buttons still need an accessible name
<button type="button" aria-label="Close dialog" onClick={onClose}>
  <XIcon aria-hidden="true" />
</button>`,
      },
      { type: 'h2', id: 'forms', text: '2. Forms: labels, errors and instructions' },
      {
        type: 'p',
        text: 'Every input needs a programmatic label — a visible label element tied with htmlFor, not just a placeholder that disappears as soon as someone types. Errors should be linked to the field and announced, not only shown in red.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useId } from 'react'

export function EmailField({ error }: { error?: string }) {
  const id = useId()
  const errorId = \`\${id}-error\`
  return (
    <div>
      <label htmlFor={id}>Work email</label>
      <input
        id={id}
        type="email"
        autoComplete="email"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
      />
      {error && <p id={errorId} role="alert">{error}</p>}
    </div>
  )
}`,
      },
      { type: 'h2', id: 'keyboard', text: '3. Keyboard and focus' },
      {
        type: 'ul',
        items: [
          'Unplug the mouse and tab through the page. Every interactive element should be reachable, in a sensible order, with a visible focus indicator.',
          'Never remove outlines without a replacement; style :focus-visible so keyboard users see focus and mouse users don’t get rings on click.',
          'Add a “Skip to content” link as the first focusable element.',
          'Dialogs must move focus inside when they open, trap it while open, close on Escape and return focus to the trigger. The native dialog element with showModal() handles much of this.',
          'Avoid positive tabIndex values; they create a focus order that no longer matches the page.',
        ],
      },
      { type: 'h2', id: 'visual', text: '4. Colour, contrast, text and motion' },
      {
        type: 'ul',
        items: [
          'Meet WCAG AA contrast: 4.5:1 for normal text, 3:1 for large text and for UI components such as input borders and icons.',
          'Don’t rely on colour alone — pair a red border with an error message or icon, and keep links distinguishable beyond colour.',
          'Size text in rem so it scales with the user’s browser settings, and make sure the layout survives 200% zoom.',
          'Respect prefers-reduced-motion: disable parallax, autoplay and large transitions for people who ask for less motion.',
          'Give meaningful images descriptive alt text and decorative ones alt="".',
        ],
      },
      {
        type: 'code',
        lang: 'css',
        code: `:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
      },
      { type: 'h2', id: 'dynamic', text: '5. Dynamic content in a single-page app' },
      {
        type: 'p',
        text: 'Client-side updates are invisible to screen readers unless you announce them. Use a polite live region for status messages such as “Added to cart” or “3 results”, and make sure it exists in the DOM before the message is inserted. Loading states should be announced too, not just shown as a spinner. Next.js announces route changes for you, but after navigation or when content is replaced, check that focus lands somewhere sensible rather than on a removed element.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// Render once, then update the text
<div aria-live="polite" className="sr-only">{statusMessage}</div>`,
      },
      { type: 'h2', id: 'testing', text: '6. Test it, automatically and by hand' },
      {
        type: 'ul',
        items: [
          'eslint-plugin-jsx-a11y catches missing alt text, click handlers on non-interactive elements and similar mistakes as you type.',
          'axe DevTools or Lighthouse flag contrast, label and ARIA issues; @axe-core/playwright or jest-axe can run the same checks in CI.',
          'Automated tools only catch part of the problem. Do a keyboard-only pass and try a screen reader — VoiceOver on macOS, NVDA on Windows — on your key flows.',
        ],
      },
      { type: 'h2', id: 'takeaway', text: 'Takeaway' },
      {
        type: 'note',
        text: 'Before shipping a component, check five things: it uses the right element, everything has a name or label, it works with the keyboard and shows focus, it passes contrast and respects reduced motion, and dynamic changes are announced. Automated checks in CI keep it that way.',
      },
    ],
  },
]
