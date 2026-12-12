/**
 * Tenth batch — high-volume, worldwide searches: Next.js 16, useEffect,
 * enums vs unions, fetch error handling, React keys, Route Handlers vs
 * Server Actions, Tailwind CSS v4 and SQL joins.
 */
import type { Post } from './writing'

const D = '2026-12-12'

export const BATCH_10: Post[] = [
  // ───────────────────────── Next.js 16 ─────────────────────────
  {
    slug: 'nextjs-16-new-features-upgrade-guide',
    title: 'Next.js 16: the new features that matter and how to upgrade without surprises',
    seoTitle: 'Next.js 16: New Features and How to Upgrade',
    description:
      'What changed in Next.js 16: Turbopack by default, Cache Components and use cache, proxy.ts, new caching APIs, breaking changes and an upgrade checklist.',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Next.js 16 is less about one headline feature and more about making defaults explicit: the bundler, the caching model and the request interception file all changed. This site runs on Next.js 16, so this is the list I actually worked through — what is new, what breaks, and the order I would upgrade in.',
      },
      { type: 'h2', id: 'turbopack-default', text: 'Turbopack is now the default bundler' },
      {
        type: 'p',
        text: 'Both next dev and next build use Turbopack out of the box. For most App Router projects the switch is invisible apart from faster builds and Fast Refresh. If you depend on a custom webpack() function in next.config, the build will tell you; you can keep webpack temporarily with the --webpack flag while you port that config.',
      },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "build:webpack": "next build --webpack"
  }
}`,
      },
      { type: 'h2', id: 'cache-components', text: 'Cache Components and the use cache directive' },
      {
        type: 'p',
        text: 'The biggest conceptual change is that caching is opt-in and explicit. With cacheComponents enabled, pages are dynamic by default, and you mark the parts that should be cached with the "use cache" directive — on a file, a component or an async function. cacheLife sets how long an entry lives and cacheTag gives it a name you can invalidate later. This replaces the experimental PPR and dynamicIO flags from Next.js 15.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// next.config.ts
import type { NextConfig } from 'next'

const config: NextConfig = { cacheComponents: true }
export default config

// lib/products.ts
import { cacheLife, cacheTag } from 'next/cache'

export async function getProducts() {
  'use cache'
  cacheLife('hours')
  cacheTag('products')
  const res = await fetch('https://api.example.com/products')
  return res.json()
}`,
      },
      { type: 'h2', id: 'new-caching-apis', text: 'New caching APIs: revalidateTag, updateTag and refresh' },
      {
        type: 'ul',
        items: [
          'revalidateTag(tag, profile) now takes a cacheLife profile as the second argument, for example revalidateTag(\'products\', \'max\'). Visitors get the cached version while a fresh one is generated in the background (stale-while-revalidate).',
          'updateTag(tag) is new and only works inside Server Actions. It expires the entry and makes the same request read fresh data, so a user sees their own edit immediately (read-your-writes).',
          'refresh() is new and also Server Action only. It refreshes uncached data on the page, such as a notification count, without touching the cache.',
        ],
      },
      {
        type: 'code',
        lang: 'ts',
        code: `'use server'
import { updateTag } from 'next/cache'

export async function renameProduct(id: string, name: string) {
  await db.product.update({ where: { id }, data: { name } })
  updateTag('products') // the user sees the new name on this response
}`,
      },
      { type: 'h2', id: 'proxy-ts', text: 'middleware.ts is now proxy.ts' },
      {
        type: 'p',
        text: 'The file is renamed to proxy.ts and the exported function to proxy, and it runs on the Node.js runtime. The logic — matchers, redirects, rewrites, header changes — is the same. Rename the file and the function, and keep the work inside it light, because it runs before every matched request.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// proxy.ts (was middleware.ts)
import { NextResponse, type NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  if (!request.cookies.has('session')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next()
}

export const config = { matcher: ['/dashboard/:path*'] }`,
      },
      { type: 'h2', id: 'react-19-2', text: 'React 19.2 and the React Compiler' },
      {
        type: 'p',
        text: 'Next.js 16 ships with React 19.2, which adds View Transitions, useEffectEvent and the Activity component. Support for the React Compiler is stable: set reactCompiler: true to get automatic memoization. It is not on by default because it adds build time, so measure on your own app before deleting every useMemo.',
      },
      { type: 'h2', id: 'breaking-changes', text: 'Breaking changes to check before upgrading' },
      {
        type: 'ul',
        items: [
          'Node.js 20.9 or newer and TypeScript 5.1 or newer are required.',
          'params, searchParams, cookies(), headers() and draftMode() must be awaited. The synchronous fallback from Next.js 15 is gone.',
          'next lint is removed. Run ESLint (or Biome) directly, and next build no longer lints.',
          'serverRuntimeConfig and publicRuntimeConfig are removed. Use environment variables.',
          'next/image: images.domains is deprecated in favour of remotePatterns, the default minimumCacheTTL is now 4 hours, the default qualities list is [75], and local images with query strings need images.localPatterns.',
          'Parallel route slots need an explicit default.js file.',
          'AMP support is removed.',
        ],
      },
      { type: 'h2', id: 'upgrade-checklist', text: 'A safe upgrade order' },
      {
        type: 'ul',
        items: [
          'Run the codemod: npx @next/codemod@canary upgrade latest. It handles the async APIs, the proxy rename and config changes.',
          'Fix type errors, then run your test suite and a production build locally.',
          'Replace next lint in package.json and CI with eslint.',
          'Turn on cacheComponents in a separate change, so caching regressions are easy to find.',
          'Check image quality and caching on real pages, since the next/image defaults changed.',
          'Deploy to a preview URL and compare Core Web Vitals before and after.',
        ],
      },
      {
        type: 'note',
        text: 'This is the list that mattered for a mid-sized App Router site. Read the official Next.js 16 upgrade guide for the full set of changes before upgrading a large app.',
      },
    ],
  },

  // ───────────────────────── useEffect ─────────────────────────
  {
    slug: 'react-useeffect-dependency-array-cleanup',
    title: 'React useEffect explained: the dependency array, cleanup, and the mistakes that cause infinite loops',
    seoTitle: 'React useEffect: Dependency Array and Cleanup Explained',
    description:
      'How React useEffect really works: when it runs, what the dependency array does, cleanup timing, Strict Mode double runs, and fixes for infinite loops.',
    published: D,
    updated: D,
    tags: ['React', 'JavaScript', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'useEffect is the hook most React bugs pass through: infinite loops, stale values, duplicate requests. Nearly all of them come from one misunderstanding — the dependency array is not a list of “when to run”, it is a list of every value from the component that the effect reads. Get that right and the rest follows.',
      },
      { type: 'h2', id: 'when-it-runs', text: 'When an effect runs' },
      {
        type: 'p',
        text: 'Effects run after React has committed the render to the screen. What happens next depends on the second argument:',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `useEffect(() => {
  // no array: runs after every render
})

useEffect(() => {
  // empty array: runs once after the first render (mount)
}, [])

useEffect(() => {
  // runs after the first render and whenever userId changes
}, [userId])`,
      },
      {
        type: 'p',
        text: 'React compares each dependency with its previous value using Object.is. Primitives compare by value; objects, arrays and functions compare by reference. That second rule is where most infinite loops come from.',
      },
      { type: 'h2', id: 'cleanup', text: 'The cleanup function' },
      {
        type: 'p',
        text: 'If the effect returns a function, React calls it before the effect runs again and when the component unmounts. Anything the effect starts — a subscription, a timer, an event listener, a request — the cleanup stops.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `useEffect(() => {
  function onResize() {
    setWidth(window.innerWidth)
  }
  window.addEventListener('resize', onResize)
  return () => window.removeEventListener('resize', onResize)
}, [])`,
      },
      { type: 'h2', id: 'strict-mode', text: 'Why your effect runs twice in development' },
      {
        type: 'p',
        text: 'In Strict Mode, React mounts each component, unmounts it, and mounts it again — in development only. It is a deliberate test: if running setup, cleanup, setup causes a visible bug, the cleanup is missing. Do not disable Strict Mode to hide it; add the cleanup. Production runs the effect once.',
      },
      { type: 'h2', id: 'infinite-loops', text: 'Fixing infinite loops' },
      {
        type: 'p',
        text: 'The classic loop: an object or function is created during render, listed as a dependency, and the effect sets state. New render, new reference, effect runs again, forever.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// ❌ options is a new object on every render
const options = { userId, includeArchived: false }
useEffect(() => {
  fetchOrders(options).then(setOrders)
}, [options])

// ✅ depend on the primitive values instead
useEffect(() => {
  fetchOrders({ userId, includeArchived: false }).then(setOrders)
}, [userId])`,
      },
      {
        type: 'ul',
        items: [
          'Move objects and functions inside the effect when only the effect uses them.',
          'Depend on primitives (ids, strings, numbers) rather than whole objects.',
          'If a function must be shared, wrap it in useCallback so its reference is stable.',
          'Use a functional update — setCount(c => c + 1) — so the effect does not need count as a dependency.',
        ],
      },
      { type: 'h2', id: 'stale-closures', text: 'Stale closures and the exhaustive-deps rule' },
      {
        type: 'p',
        text: 'Leaving a value out of the array does not stop the effect from using it — it makes the effect use the value from the render in which it was created. That is a stale closure: an interval that always logs the first count, a handler that submits an old form. Keep the react-hooks/exhaustive-deps lint rule on and treat its warnings as bugs.',
      },
      {
        type: 'p',
        text: 'When you genuinely need the latest value without re-running the effect — for example, logging the current theme when a chat connects — React 19.2 adds useEffectEvent. Values read inside an effect event are always current and are not dependencies.',
      },
      { type: 'h2', id: 'you-might-not-need-it', text: 'Effects you can delete' },
      {
        type: 'ul',
        items: [
          'Derived data: compute fullName = first + " " + last during render instead of syncing it into state.',
          'Expensive derived data: use useMemo, not an effect plus state.',
          'Responding to a click: do the work in the event handler, not in an effect that watches a flag.',
          'Resetting state when a prop changes: pass a key to the component instead.',
          'Data fetching in Next.js: fetch in a Server Component or use a library such as TanStack Query.',
        ],
      },
      {
        type: 'note',
        text: 'Rule of thumb: effects are for synchronizing with something outside React — the network, the DOM, a subscription, a timer. If nothing external is involved, you probably do not need one.',
      },
    ],
  },

  // ───────────────────────── Enum vs union ─────────────────────────
  {
    slug: 'typescript-enum-vs-union-type',
    title: 'TypeScript enum vs union type: what each compiles to and which one to use',
    seoTitle: 'TypeScript Enum vs Union Type: Which Should You Use?',
    description:
      'TypeScript enums vs string union types: what each compiles to, const enum and type-stripping problems, the as const pattern, and a clear recommendation.',
    published: D,
    updated: D,
    tags: ['TypeScript', 'JavaScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Both an enum and a union of string literals describe “one of a fixed set of values”. They look interchangeable, but they behave very differently at compile time and at runtime. Short version: for new code, prefer string unions, and reach for an as const object when you also need the values at runtime.',
      },
      { type: 'h2', id: 'union-types', text: 'String literal union types' },
      {
        type: 'code',
        lang: 'ts',
        code: `type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled'

function label(status: OrderStatus) {
  switch (status) {
    case 'pending': return 'Awaiting payment'
    case 'paid': return 'Paid'
    case 'shipped': return 'On the way'
    case 'cancelled': return 'Cancelled'
  }
}

label('paid') // ✅ plain strings work, including JSON from an API`,
      },
      {
        type: 'p',
        text: 'A union is erased completely when TypeScript compiles — zero runtime code. It works with plain strings from JSON, autocompletes in editors, and with a switch it gives exhaustiveness checking: add \'refunded\' and every switch that misses it reports an error.',
      },
      { type: 'h2', id: 'enums', text: 'What enums compile to' },
      {
        type: 'code',
        lang: 'ts',
        code: `enum Direction { Up, Down }

// compiles to roughly:
var Direction;
(function (Direction) {
  Direction[Direction["Up"] = 0] = "Up";
  Direction[Direction["Down"] = 1] = "Down";
})(Direction || (Direction = {}));`,
      },
      {
        type: 'p',
        text: 'An enum is one of the few TypeScript features that emits JavaScript. Numeric enums also get a reverse mapping, so Object.keys(Direction) returns both the names and the numbers — a common source of bugs when building dropdowns.',
      },
      {
        type: 'p',
        text: 'String enums avoid the reverse mapping but are nominal: a function that takes Status.Paid will not accept the string \'paid\', even though that is the exact runtime value. Data from an API has to be cast or mapped before you can use it.',
      },
      { type: 'h2', id: 'tooling-problems', text: 'Enums and modern tooling' },
      {
        type: 'ul',
        items: [
          'const enum is inlined by tsc, but tools that compile one file at a time (esbuild, SWC, Babel) cannot inline it across files. That is why isolatedModules warns about it.',
          'Node.js can run .ts files by stripping types, but stripping only removes syntax — it cannot generate the code an enum needs.',
          'TypeScript 5.8 added the erasableSyntaxOnly flag, which reports enums (and other code-generating syntax) as errors so your code stays compatible with type stripping.',
        ],
      },
      { type: 'h2', id: 'as-const', text: 'The as const object pattern' },
      {
        type: 'p',
        text: 'When you need the values at runtime — to render options or validate input — define them once as a constant object or array and derive the type from it:',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `export const ORDER_STATUS = ['pending', 'paid', 'shipped', 'cancelled'] as const
export type OrderStatus = (typeof ORDER_STATUS)[number]
// 'pending' | 'paid' | 'shipped' | 'cancelled'

// a runtime type guard from the same list
export const isOrderStatus = (v: string): v is OrderStatus =>
  (ORDER_STATUS as readonly string[]).includes(v)

// or with named keys, enum-style
export const Role = { Admin: 'admin', Editor: 'editor', Viewer: 'viewer' } as const
export type Role = (typeof Role)[keyof typeof Role] // 'admin' | 'editor' | 'viewer'`,
      },
      {
        type: 'p',
        text: 'With Zod you get the same in one line: const OrderStatus = z.enum([\'pending\', \'paid\']) gives you runtime validation, the list of options and the type via z.infer.',
      },
      { type: 'h2', id: 'recommendation', text: 'Which to use' },
      {
        type: 'ul',
        items: [
          'Default: a string literal union. No runtime cost, works with JSON, exhaustive switches.',
          'Need the values at runtime: an as const array or object, with the type derived from it.',
          'Validating input: z.enum from Zod.',
          'Existing codebase full of enums: keep them consistent; do not mix styles in one module. Avoid const enum in libraries.',
        ],
      },
    ],
  },

  // ───────────────────────── fetch errors ─────────────────────────
  {
    slug: 'javascript-fetch-error-handling',
    title: 'Fetch error handling in JavaScript: HTTP errors, timeouts, aborts and retries',
    seoTitle: 'JavaScript Fetch Error Handling: The Complete Guide',
    description:
      'Why fetch does not throw on 404 or 500: check response.ok, add timeouts with AbortSignal.timeout, handle aborts and retry safely, with a typed wrapper.',
    published: D,
    updated: D,
    tags: ['JavaScript', 'TypeScript', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'The most common fetch bug is assuming it throws when the server returns an error. It does not. fetch only rejects when the request could not be completed at all — the network is down, DNS failed, CORS blocked it, or it was aborted. A 404 or a 500 is a successful fetch with a response you have to check.',
      },
      { type: 'h2', id: 'check-response-ok', text: 'Always check response.ok' },
      {
        type: 'code',
        lang: 'ts',
        code: `// ❌ a 500 goes straight to res.json() and fails in a confusing way
const res = await fetch('/api/orders')
const orders = await res.json()

// ✅
const res = await fetch('/api/orders')
if (!res.ok) {
  throw new Error('Request failed with status ' + res.status)
}
const orders = await res.json()`,
      },
      {
        type: 'p',
        text: 'response.ok is true for status codes 200 to 299. Everything else — including 401, 404, 422 and 503 — is your responsibility.',
      },
      { type: 'h2', id: 'error-class', text: 'A typed HttpError with the server’s message' },
      {
        type: 'p',
        text: 'Most APIs send a useful error body. Keep it, along with the status, so the UI can tell “log in again” apart from “fix this field” and “try later”:',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `export class HttpError extends Error {
  constructor(
    public status: number,
    public body: unknown,
  ) {
    super('HTTP ' + status)
    this.name = 'HttpError'
  }
}

async function readBody(res: Response): Promise<unknown> {
  const type = res.headers.get('content-type') ?? ''
  if (type.includes('application/json')) return res.json().catch(() => null)
  return res.text()
}

export async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init)
  if (!res.ok) throw new HttpError(res.status, await readBody(res))
  if (res.status === 204) return undefined as T
  return (await res.json()) as T
}`,
      },
      { type: 'h2', id: 'timeouts', text: 'Timeouts with AbortSignal.timeout' },
      {
        type: 'p',
        text: 'fetch has no timeout of its own; a hanging server can leave a spinner up for minutes. AbortSignal.timeout(ms) creates a signal that aborts on its own. When it fires, fetch rejects with a DOMException named TimeoutError. A manual abort — a user leaving the page, a React effect cleaning up — rejects with AbortError. Combine both with AbortSignal.any:',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `const controller = new AbortController()

try {
  const data = await request('/api/report', {
    signal: AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]),
  })
} catch (err) {
  if (err instanceof DOMException && err.name === 'TimeoutError') {
    // the server took too long: show "try again"
  } else if (err instanceof DOMException && err.name === 'AbortError') {
    // we cancelled it ourselves: do nothing
  } else if (err instanceof HttpError) {
    // the server answered with an error status
  } else {
    // network failure, CORS, offline
  }
}`,
      },
      { type: 'h2', id: 'retries', text: 'Retrying safely' },
      {
        type: 'ul',
        items: [
          'Retry network errors, timeouts, 429 and 5xx responses. Never retry 4xx validation or auth errors — they will fail the same way.',
          'Only retry idempotent requests (GET, PUT, DELETE) automatically. Retrying a POST can create duplicate orders unless the API supports idempotency keys.',
          'Back off exponentially with jitter, and respect a Retry-After header when the server sends one.',
          'Cap the attempts — three is usually enough.',
        ],
      },
      {
        type: 'code',
        lang: 'ts',
        code: `const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

function isRetryable(err: unknown) {
  if (err instanceof HttpError) return err.status === 429 || err.status >= 500
  if (err instanceof DOMException) return err.name === 'TimeoutError'
  return err instanceof TypeError // network failure
}

export async function withRetry<T>(fn: () => Promise<T>, attempts = 3): Promise<T> {
  for (let i = 0; ; i++) {
    try {
      return await fn()
    } catch (err) {
      if (i >= attempts - 1 || !isRetryable(err)) throw err
      await sleep(2 ** i * 300 + Math.random() * 200)
    }
  }
}

const orders = await withRetry(() => request('/api/orders', { signal: AbortSignal.timeout(8000) }))`,
      },
      { type: 'h2', id: 'json-errors', text: 'Do not forget JSON parse errors' },
      {
        type: 'p',
        text: 'A proxy or CDN error page returns HTML with a 200 or 502, and res.json() then throws a SyntaxError. Checking the content-type before parsing, as readBody does above, turns that into a clear error instead of “Unexpected token <”.',
      },
      {
        type: 'note',
        text: 'Checklist: check res.ok, keep the status and body in a typed error, set a timeout, tell TimeoutError apart from AbortError, and retry only idempotent requests on 429, 5xx and network errors.',
      },
    ],
  },

  // ───────────────────────── React keys ─────────────────────────
  {
    slug: 'react-key-prop-lists-index-as-key',
    title: 'React keys explained: why index as key breaks lists, and how to pick a good key',
    seoTitle: 'React Keys Explained: Why Index as Key Breaks Lists',
    description:
      'What the React key prop does, why using the array index as key causes wrong inputs and lost state, how to choose stable keys, and how keys reset state.',
    published: D,
    updated: D,
    tags: ['React', 'JavaScript', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Every React developer has seen “Each child in a list should have a unique key prop” and silenced it with key={index}. Most of the time nothing visibly breaks. Then someone adds sorting or deletes a row, and a text field shows the wrong value. Here is what keys do and how to pick one.',
      },
      { type: 'h2', id: 'what-keys-do', text: 'What a key does' },
      {
        type: 'p',
        text: 'When a list re-renders, React has to match each new element with an element from the previous render to decide what to update, move, create or destroy. The key is that identity. Same key: React keeps the component, its state and its DOM node, and only updates props. New key: React creates a fresh component. Missing key: it falls back to position.',
      },
      { type: 'h2', id: 'index-as-key', text: 'Why index as key breaks' },
      {
        type: 'p',
        text: 'With key={index}, identity is position. Delete the first row and the old second row now has key 0, so React reuses the first row’s component — including any state it holds, like the contents of an uncontrolled input or an “expanded” flag.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// ❌ delete "Milk" and the input typed next to it stays on the first row
{items.map((item, index) => (
  <li key={index}>
    {item.name} <input placeholder="Note" />
  </li>
))}

// ✅ identity follows the item, not its position
{items.map((item) => (
  <li key={item.id}>
    {item.name} <input placeholder="Note" />
  </li>
))}`,
      },
      {
        type: 'p',
        text: 'Index is acceptable only when the list is static — never reordered, filtered or edited in the middle — and the items hold no state. A rendered list of footer links qualifies; a to-do list does not.',
      },
      { type: 'h2', id: 'choosing-a-key', text: 'Choosing a good key' },
      {
        type: 'ul',
        items: [
          'Use the id from your data: a database id, a SKU, a slug.',
          'For items created on the client, generate an id once when the item is created — crypto.randomUUID() — and store it with the item.',
          'Never generate keys during render (Math.random() or randomUUID inside map). Every render then creates new components and throws away all state and DOM.',
          'Keys only need to be unique among siblings, not across the whole app.',
          'Combine fields when there is no single id: key={order.id + "-" + line.sku}.',
        ],
      },
      { type: 'h2', id: 'fragments', text: 'Keys on fragments' },
      {
        type: 'p',
        text: 'The short <> syntax cannot take a key. When a list item renders several siblings, use Fragment explicitly:',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { Fragment } from 'react'

{terms.map((term) => (
  <Fragment key={term.id}>
    <dt>{term.word}</dt>
    <dd>{term.definition}</dd>
  </Fragment>
))}`,
      },
      { type: 'h2', id: 'key-reset-state', text: 'Using a key to reset state' },
      {
        type: 'p',
        text: 'Because a new key means a new component, you can reset a component on purpose by changing its key. This is the clean replacement for an effect that copies props into state:',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// The form starts fresh whenever a different customer is selected
<CustomerForm key={customer.id} customer={customer} />`,
      },
      { type: 'h2', id: 'performance', text: 'Keys and performance' },
      {
        type: 'p',
        text: 'Stable keys also make updates cheaper. When you sort 500 rows with proper keys, React moves existing DOM nodes. With index keys it updates the content of almost every row instead. In virtualized lists and data grids the difference is very visible.',
      },
      {
        type: 'note',
        text: 'Rule: the key should identify the thing, not its place in the list. Use a stable id from your data, generate one at creation time if needed, and change the key when you want a fresh component.',
      },
    ],
  },

  // ─────────────── Route Handlers vs Server Actions ───────────────
  {
    slug: 'nextjs-route-handlers-vs-server-actions',
    title: 'Next.js Route Handlers vs Server Actions: when to use each in the App Router',
    seoTitle: 'Next.js Route Handlers vs Server Actions: When to Use Each',
    description:
      'Next.js Route Handlers vs Server Actions: how each works, which to use for forms, webhooks, public APIs and data fetching, and how to secure both.',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'TypeScript', 'Security'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'The App Router gives you two ways to run code on the server in response to the client: Route Handlers (route.ts files) and Server Actions (functions marked "use server"). They overlap enough to cause confusion. The short answer: Server Actions for mutations triggered by your own UI, Route Handlers for everything that is an HTTP API.',
      },
      { type: 'h2', id: 'route-handlers', text: 'Route Handlers: real HTTP endpoints' },
      {
        type: 'p',
        text: 'A route.ts file exports functions named after HTTP methods. You get a standard Request and return a standard Response, at a URL you control.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// app/api/orders/route.ts
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const status = searchParams.get('status') ?? 'all'
  const orders = await db.order.findMany({ where: status === 'all' ? {} : { status } })
  return NextResponse.json(orders)
}

export async function POST(request: Request) {
  const body = await request.json()
  const order = await db.order.create({ data: body }) // validate first in real code
  return NextResponse.json(order, { status: 201 })
}`,
      },
      {
        type: 'p',
        text: 'GET handlers are not cached by default since Next.js 15; opt in explicitly when the response can be shared.',
      },
      { type: 'h2', id: 'server-actions', text: 'Server Actions: functions called from your UI' },
      {
        type: 'p',
        text: 'A Server Action is an async function that Next.js exposes behind a generated POST endpoint. You call it like a function or pass it to a form’s action prop, and you can revalidate cached data in the same round trip.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/orders/actions.ts
'use server'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const Schema = z.object({ id: z.string(), note: z.string().max(500) })

export async function addNote(formData: FormData) {
  const user = await requireUser() // actions are public endpoints: always check
  const { id, note } = Schema.parse(Object.fromEntries(formData))
  await db.order.update({ where: { id, ownerId: user.id }, data: { note } })
  revalidatePath('/orders')
}

// app/orders/NoteForm.tsx
<form action={addNote}>
  <input type="hidden" name="id" value={order.id} />
  <textarea name="note" />
  <button>Save</button>
</form>`,
      },
      {
        type: 'p',
        text: 'Forms using an action work before JavaScript loads (progressive enhancement), and useActionState and useFormStatus give you pending and error states without hand-written fetch code.',
      },
      { type: 'h2', id: 'which-to-use', text: 'Which one to use' },
      {
        type: 'ul',
        items: [
          'Form submits, button clicks, mutations from your own pages: Server Action.',
          'Webhooks from Stripe, GitHub or any third party: Route Handler — they need a fixed URL and raw request access.',
          'An API used by a mobile app, another service or a public integration: Route Handler.',
          'Streaming responses, file downloads, custom headers, CORS or non-JSON content: Route Handler.',
          'Reading data for a page: neither — fetch directly in a Server Component.',
          'Reading data from a Client Component: a Route Handler (GET), or pass data down from a Server Component.',
        ],
      },
      { type: 'h2', id: 'why-not-actions-for-reads', text: 'Why not use Server Actions to fetch data?' },
      {
        type: 'p',
        text: 'Actions always use POST, so responses cannot be cached by the browser or a CDN, and calls from the same client are processed one after another rather than in parallel. They are built for mutations. Data reads belong in Server Components or GET endpoints.',
      },
      { type: 'h2', id: 'security', text: 'Securing both' },
      {
        type: 'ul',
        items: [
          'Every Server Action is a reachable POST endpoint. Authenticate and authorize inside the action itself, even if the button is only shown to admins.',
          'Validate every input with a schema (Zod, Valibot). Types are not checked at runtime.',
          'Scope database writes to the current user (where: { id, ownerId }), not just the id from the form.',
          'In Route Handlers, verify webhook signatures and add rate limiting to public endpoints.',
          'Never return secrets or entire database rows; return only what the UI needs.',
        ],
      },
      {
        type: 'note',
        text: 'Rule of thumb: if a URL should exist for it, use a Route Handler. If it is something the user does on one of your pages, use a Server Action.',
      },
    ],
  },

  // ───────────────────────── Tailwind v4 ─────────────────────────
  {
    slug: 'tailwind-css-v4-nextjs-setup-migration',
    title: 'Tailwind CSS v4 with Next.js: setup, CSS-first config and migrating from v3',
    seoTitle: 'Tailwind CSS v4 with Next.js: Setup and Migration Guide',
    description:
      'Set up Tailwind CSS v4 in Next.js: the PostCSS plugin, @import, @theme tokens, dark mode with @custom-variant, and what changes when you migrate from v3.',
    published: D,
    updated: D,
    tags: ['Next.js', 'CSS', 'Tailwind CSS'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Tailwind CSS v4 moves configuration out of tailwind.config.js and into your CSS, detects your source files automatically and builds much faster. This site uses Tailwind v4 with Next.js; here is the setup and the migration notes that saved me time.',
      },
      { type: 'h2', id: 'install', text: 'Install and configure PostCSS' },
      {
        type: 'code',
        lang: 'bash',
        code: `npm install tailwindcss @tailwindcss/postcss postcss`,
      },
      {
        type: 'code',
        lang: 'js',
        code: `// postcss.config.mjs
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}`,
      },
      {
        type: 'p',
        text: 'Then replace the three @tailwind directives from v3 with a single import at the top of your global stylesheet:',
      },
      {
        type: 'code',
        lang: 'css',
        code: `/* app/globals.css */
@import "tailwindcss";`,
      },
      {
        type: 'p',
        text: 'There is no content array to maintain. v4 scans your project for class names and skips files in .gitignore. If classes live somewhere it does not look, such as a package in node_modules, add it with @source "../node_modules/my-ui-lib".',
      },
      { type: 'h2', id: 'theme', text: 'Design tokens with @theme' },
      {
        type: 'p',
        text: 'Theme values are CSS variables declared in an @theme block. Each variable creates the matching utilities and stays available as a normal CSS variable:',
      },
      {
        type: 'code',
        lang: 'css',
        code: `@import "tailwindcss";

@theme {
  --color-brand: #ff4f0f;
  --color-ink: #082e44;
  --font-sans: "Geist", system-ui, sans-serif;
  --breakpoint-3xl: 120rem;
}

/* now available: bg-brand, text-ink, font-sans, 3xl:grid-cols-6
   and var(--color-brand) in any CSS */`,
      },
      { type: 'h2', id: 'dark-mode', text: 'Class-based dark mode' },
      {
        type: 'p',
        text: 'By default the dark: variant follows the operating system’s prefers-color-scheme. To toggle with a class on <html> — what most theme switchers do — redefine the variant:',
      },
      {
        type: 'code',
        lang: 'css',
        code: `@custom-variant dark (&:where(.dark, .dark *));`,
      },
      { type: 'h2', id: 'migrate-from-v3', text: 'Migrating from v3' },
      {
        type: 'p',
        text: 'Start with the official upgrade tool on a clean branch: npx @tailwindcss/upgrade. It updates dependencies, moves your config into CSS and renames classes in your templates. Then review the diff for these changes:',
      },
      {
        type: 'ul',
        items: [
          'Scale renames: shadow-sm is now shadow-xs and shadow is shadow-sm; the same shift applies to rounded and blur.',
          'outline-none is now outline-hidden; the new outline-none really sets outline-style: none.',
          'ring now defaults to 1px instead of 3px — use ring-3 for the old look.',
          'The default border and divide color is currentColor instead of gray-200, so add a color to bare border classes.',
          'Opacity utilities like bg-opacity-50 are gone; use the slash syntax: bg-black/50.',
          'A JavaScript config still works with @config "../tailwind.config.js" while you migrate, and plugins load with @plugin.',
        ],
      },
      { type: 'h2', id: 'browser-support', text: 'Browser support' },
      {
        type: 'p',
        text: 'v4 relies on modern CSS — cascade layers, @property and color-mix() — and targets Safari 16.4+, Chrome 111+ and Firefox 128+. If you must support older browsers, stay on v3.4 for now.',
      },
      {
        type: 'note',
        text: 'Summary: install @tailwindcss/postcss, @import "tailwindcss", move tokens into @theme, run the upgrade tool, then check shadows, rings, borders and outlines visually before shipping.',
      },
    ],
  },

  // ───────────────────────── SQL joins ─────────────────────────
  {
    slug: 'sql-joins-explained-inner-left-right-full',
    title: 'SQL joins explained with examples: INNER, LEFT, RIGHT, FULL and the mistakes that change your results',
    seoTitle: 'SQL Joins Explained: INNER, LEFT, RIGHT and FULL JOIN',
    description:
      'SQL joins explained with one small dataset: INNER, LEFT, RIGHT, FULL OUTER, CROSS and self joins, the WHERE vs ON trap, anti-joins and duplicated rows.',
    published: D,
    updated: D,
    tags: ['SQL', 'PostgreSQL'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Joins are easiest to understand with one small dataset and the actual rows each join returns. These examples use PostgreSQL, but everything here works the same in MySQL, SQL Server and SQLite (SQLite gained RIGHT and FULL joins in version 3.39).',
      },
      { type: 'h2', id: 'example-data', text: 'The example tables' },
      {
        type: 'code',
        lang: 'sql',
        code: `-- customers                -- orders
-- id | name                  -- id | customer_id | total
--  1 | Asha                  -- 10 |           1 |   500
--  2 | Ben                   -- 11 |           1 |   120
--  3 | Chen                  -- 12 |           2 |    80
--                            -- 13 |        NULL |    60  (guest checkout)`,
      },
      { type: 'h2', id: 'inner-join', text: 'INNER JOIN: only matching rows' },
      {
        type: 'code',
        lang: 'sql',
        code: `SELECT c.name, o.id AS order_id, o.total
FROM customers c
JOIN orders o ON o.customer_id = c.id;

-- Asha | 10 | 500
-- Asha | 11 | 120
-- Ben  | 12 |  80`,
      },
      {
        type: 'p',
        text: 'JOIN means INNER JOIN. Chen has no orders and order 13 has no customer, so both disappear.',
      },
      { type: 'h2', id: 'left-join', text: 'LEFT JOIN: every row from the left table' },
      {
        type: 'code',
        lang: 'sql',
        code: `SELECT c.name, o.id AS order_id, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;

-- Asha | 10   | 500
-- Asha | 11   | 120
-- Ben  | 12   |  80
-- Chen | NULL | NULL`,
      },
      {
        type: 'p',
        text: 'Every customer appears; where there is no match, the order columns are NULL. This is the join for “all customers and their orders, if any”.',
      },
      { type: 'h2', id: 'right-and-full', text: 'RIGHT JOIN and FULL OUTER JOIN' },
      {
        type: 'p',
        text: 'RIGHT JOIN keeps every row from the right table instead — here it would keep guest order 13 with a NULL name. It is the same as a LEFT JOIN with the tables swapped, and most teams just write the LEFT JOIN. FULL OUTER JOIN keeps unmatched rows from both sides:',
      },
      {
        type: 'code',
        lang: 'sql',
        code: `SELECT c.name, o.id AS order_id
FROM customers c
FULL OUTER JOIN orders o ON o.customer_id = c.id;

-- Asha | 10
-- Asha | 11
-- Ben  | 12
-- Chen | NULL
-- NULL | 13`,
      },
      { type: 'h2', id: 'where-vs-on', text: 'The WHERE vs ON trap' },
      {
        type: 'p',
        text: 'The most common join bug: filtering the right table in WHERE silently turns a LEFT JOIN into an INNER JOIN, because the NULL rows fail the condition.',
      },
      {
        type: 'code',
        lang: 'sql',
        code: `-- ❌ Chen disappears: NULL > 100 is not true
SELECT c.name, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.total > 100;

-- ✅ filter the joined table in ON to keep every customer
SELECT c.name, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.total > 100;
-- Asha | 500
-- Asha | 120
-- Ben  | NULL
-- Chen | NULL`,
      },
      { type: 'h2', id: 'anti-join', text: 'Finding rows with no match (anti-join)' },
      {
        type: 'code',
        lang: 'sql',
        code: `-- customers who never ordered
SELECT c.name
FROM customers c
WHERE NOT EXISTS (
  SELECT 1 FROM orders o WHERE o.customer_id = c.id
);
-- Chen`,
      },
      {
        type: 'p',
        text: 'LEFT JOIN … WHERE o.id IS NULL gives the same result. Avoid NOT IN with a subquery: if the subquery returns any NULL — like the guest order here — NOT IN returns no rows at all.',
      },
      { type: 'h2', id: 'cross-and-self', text: 'CROSS JOIN and self joins' },
      {
        type: 'p',
        text: 'CROSS JOIN returns every combination of rows (3 customers × 4 orders = 12 rows). It is useful for generating grids, such as every product for every date, and dangerous by accident. A self join joins a table to itself, for example employees to their managers:',
      },
      {
        type: 'code',
        lang: 'sql',
        code: `SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id;`,
      },
      { type: 'h2', id: 'duplicate-rows', text: 'Why joins multiply rows (and break your totals)' },
      {
        type: 'p',
        text: 'A join returns one row per matching pair. Join customers to orders and to addresses at the same time, and a customer with 3 orders and 2 addresses produces 6 rows — so SUM(o.total) counts each order twice. Aggregate in a subquery first, then join the result:',
      },
      {
        type: 'code',
        lang: 'sql',
        code: `SELECT c.name, COALESCE(t.revenue, 0) AS revenue
FROM customers c
LEFT JOIN (
  SELECT customer_id, SUM(total) AS revenue
  FROM orders
  GROUP BY customer_id
) t ON t.customer_id = c.id;`,
      },
      { type: 'h2', id: 'performance', text: 'Join performance' },
      {
        type: 'ul',
        items: [
          'Index foreign key columns such as orders.customer_id. PostgreSQL does not create these automatically.',
          'Select only the columns you need; wide joins move a lot of data.',
          'Use EXPLAIN ANALYZE to see whether the planner chose a nested loop, hash or merge join, and where the time goes.',
        ],
      },
      {
        type: 'note',
        text: 'Cheat sheet: INNER = matches only. LEFT = all of the left table. FULL = everything from both. Filter the optional side in ON, not WHERE. Use NOT EXISTS for “has no match”. Aggregate before joining when one row can match many.',
      },
    ],
  },
]
