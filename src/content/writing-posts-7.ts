/**
 * Seventh batch — JavaScript and TypeScript fundamentals: the event loop,
 * closures, promise combinators, array methods, generics, utility types,
 * satisfies, and type vs interface.
 */
import type { Post } from './writing'

const D = '2026-12-12'

export const BATCH_7: Post[] = [
  // ───────────────────────── Event loop ─────────────────────────
  {
    slug: 'javascript-event-loop-microtasks-macrotasks',
    title: 'The JavaScript event loop: call stack, microtasks and macrotasks, with output-order puzzles',
    seoTitle: 'JavaScript Event Loop: Microtasks vs Macrotasks',
    description:
      'JavaScript event loop explained: the call stack, microtasks vs macrotasks, where async/await fits, and output-order puzzles with step-by-step answers.',
    published: D,
    updated: D,
    tags: ['JavaScript', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Most questions about “why did this log in that order?” come down to one model: JavaScript runs one piece of code at a time on a single call stack, and everything asynchronous waits in a queue until the stack is empty. Once the difference between the two main kinds of queue is clear, output-order puzzles stop being trivia and become something you can reason through line by line.',
      },
      { type: 'h2', id: 'call-stack', text: 'The call stack runs to completion' },
      {
        type: 'p',
        text: 'When a script starts, the engine pushes the top-level code onto the call stack. Each function call adds a frame; each return removes one. Nothing else runs until the stack is empty again. That is the run-to-completion guarantee: a synchronous block of code is never interrupted by a timer or a resolved promise halfway through. It is also why a long loop freezes the page — clicks, timers and rendering all wait for the stack to clear.',
      },
      {
        type: 'p',
        text: 'Asynchronous APIs don’t break this rule; they work around it. setTimeout, fetch and event listeners hand work to the host environment (the browser or Node), and when that work is ready, a callback is queued. The event loop’s job is simple: when the stack is empty, pick the next callback and run it.',
      },
      { type: 'h2', id: 'two-queues', text: 'Microtasks vs macrotasks' },
      {
        type: 'p',
        text: 'There are two queues that matter for everyday code. The task queue — often called the macrotask queue, though the HTML spec just says “tasks” — holds callbacks from setTimeout, setInterval, I/O, MessageChannel and user events. The microtask queue holds promise reactions (then, catch, finally), the continuation after an await, queueMicrotask callbacks and MutationObserver callbacks.',
      },
      {
        type: 'p',
        text: 'The rule that resolves almost every puzzle: after each task finishes, the engine drains the entire microtask queue — including microtasks added while draining — before it takes the next task or lets the browser render. One task, then all microtasks, then possibly a render, then the next task.',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `console.log('1')
setTimeout(() => console.log('2'), 0)
Promise.resolve().then(() => console.log('3'))
queueMicrotask(() => console.log('4'))
console.log('5')

// Output: 1, 5, 3, 4, 2`,
      },
      {
        type: 'p',
        text: 'The synchronous logs run first because the script itself is the current task. When it finishes, the microtask queue holds 3 and 4, in the order they were queued, so they run next. The timeout is a separate task, so it runs last even with a delay of 0 — the delay is a minimum, not a promise of immediacy.',
      },
      { type: 'h2', id: 'async-await', text: 'Where async/await fits' },
      {
        type: 'p',
        text: 'An async function runs synchronously until its first await. At that point it returns a promise to its caller, and the rest of the function is scheduled as a microtask once the awaited value settles. That catches people out, because the code before the await runs immediately.',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `async function a() {
  console.log('a1')
  await b()
  console.log('a2')
}

async function b() {
  console.log('b')
}

console.log('start')
setTimeout(() => console.log('timeout'), 0)
a()
Promise.resolve().then(() => console.log('then'))
console.log('end')

// Output: start, a1, b, end, a2, then, timeout`,
      },
      {
        type: 'p',
        text: 'Walk through it: start logs; the timeout is queued as a task; a() logs a1, calls b() which logs b synchronously, then hits await and yields. The continuation logging a2 is queued as a microtask before the then callback, because it was scheduled first. end logs, the stack empties, both microtasks run in order, and only then does the timeout get its turn.',
      },
      { type: 'h2', id: 'nested-queues', text: 'Microtasks inside tasks, and starvation' },
      {
        type: 'code',
        lang: 'javascript',
        code: `setTimeout(() => {
  console.log('t1')
  Promise.resolve().then(() => console.log('p-in-t1'))
}, 0)
setTimeout(() => console.log('t2'), 0)

// Output: t1, p-in-t1, t2`,
      },
      {
        type: 'p',
        text: 'Each timeout callback is its own task, so the microtask scheduled inside t1 runs before t2 starts. Current browsers and Node (since version 11) agree on this ordering. The flip side is starvation: a microtask that keeps queueing more microtasks never lets the loop reach the next task, so timers never fire and the page never repaints. A recursive promise chain can freeze a tab just as effectively as a while loop.',
      },
      {
        type: 'p',
        text: 'Node adds one more queue worth knowing: process.nextTick callbacks are generally processed before promise microtasks. Prefer queueMicrotask in code that needs to run in both environments.',
      },
      { type: 'h2', id: 'yielding', text: 'Using this in real code: yielding to the browser' },
      {
        type: 'p',
        text: 'The practical payoff is knowing how to split heavy work. Awaiting a resolved promise doesn’t help, because the continuation is a microtask and rendering still waits. To let the browser paint and handle input, you need to yield to a new task, for example with setTimeout. In Chromium-based browsers, scheduler.yield() does the same job with better prioritisation, but check support before relying on it.',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `const nextTask = () => new Promise((resolve) => setTimeout(resolve, 0))

async function processInChunks(items, handle, chunkSize = 500) {
  for (let i = 0; i < items.length; i += chunkSize) {
    items.slice(i, i + chunkSize).forEach(handle)
    await nextTask() // lets the browser render and handle input
  }
}`,
      },
      {
        type: 'ul',
        items: [
          'Synchronous code always runs to completion before any queued callback.',
          'After each task, the whole microtask queue drains before the next task or a render.',
          'Promise callbacks, await continuations and queueMicrotask are microtasks; timers, I/O and events are tasks.',
          'Code before the first await in an async function runs synchronously.',
          'To keep the UI responsive, yield to a new task — awaiting a resolved promise is not enough.',
        ],
      },
    ],
  },

  // ───────────────────────── TypeScript generics ─────────────────────────
  {
    slug: 'typescript-generics-practical-guide',
    title: 'TypeScript generics: a practical guide with constraints, defaults and inference',
    seoTitle: 'TypeScript Generics: A Practical Guide with Examples',
    description:
      'TypeScript generics explained with real code: constraints, defaults, inference, const type parameters, NoInfer, and generic React components.',
    published: D,
    updated: D,
    tags: ['TypeScript', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Generics let a function, type or component work with many types while keeping the relationship between its inputs and outputs. Without them, you end up choosing between duplicating code for every type or falling back to any and losing type safety. This guide sticks to the patterns that show up in real application code: API helpers, lookups, result types and reusable React components.',
      },
      { type: 'h2', id: 'type-parameters', text: 'Type parameters capture a relationship' },
      {
        type: 'p',
        text: 'A type parameter is a placeholder that gets filled in at each call site. The point is not flexibility for its own sake — it is to say “whatever goes in determines what comes out”. A useful test: if a type parameter appears only once in a signature, it probably isn’t doing anything, and a plain type like unknown would be clearer.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `function first<T>(items: readonly T[]): T | undefined {
  return items[0]
}

const n = first([1, 2, 3])        // number | undefined
const s = first(['a', 'b'])       // string | undefined

// Constraints: K must be a key of T, and the return type follows from it
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { id: 'u1', age: 31 }
const age = getProp(user, 'age')  // number
// getProp(user, 'email')         // Error: '"email"' is not assignable to '"id" | "age"'

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b
}

longest('abc', 'de')              // string
longest([1, 2], [3])              // number[]`,
      },
      { type: 'h2', id: 'constraints', text: 'Constraints say what you need, nothing more' },
      {
        type: 'p',
        text: 'The extends clause on a type parameter is a constraint: it limits what callers can pass and tells the compiler what operations are safe inside the function. In longest, the only requirement is a length property, so strings, arrays and any custom object with a length all work, and the return type stays exactly what was passed in. Annotating the parameters as { length: number } directly would accept the same inputs but return the widened type, throwing away information the caller had.',
      },
      {
        type: 'p',
        text: 'keyof constraints are the other workhorse. K extends keyof T ties the key to the object, and the indexed access type T[K] gives back the precise property type. This pattern sits under most typed helpers for sorting, grouping and picking fields — for example, a sort helper that only accepts column names that exist on the row type.',
      },
      { type: 'h2', id: 'defaults-and-inference', text: 'Defaults and inference' },
      {
        type: 'p',
        text: 'Most of the time you shouldn’t write type arguments at all; TypeScript infers them from the arguments. Explicit type arguments are for cases where nothing in the arguments carries the type — typically data coming from the network. Defaults make those types pleasant to use when the common case is obvious.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type ApiResult<TData = unknown, TError = { message: string }> =
  | { ok: true; data: TData }
  | { ok: false; error: TError }

async function fetchJson<T>(url: string, init?: RequestInit): Promise<ApiResult<T>> {
  const res = await fetch(url, init)
  if (!res.ok) return { ok: false, error: { message: \`HTTP \${res.status}\` } }
  // The cast is unchecked: validate with a schema library if the shape matters
  return { ok: true, data: (await res.json()) as T }
}

type Product = { sku: string; name: string; price: number }

const result = await fetchJson<Product[]>('/api/products')
if (result.ok) {
  result.data.map((p) => p.sku) // Product[]
}`,
      },
      {
        type: 'p',
        text: 'Be honest about what fetchJson<T> does: it is a promise from you to the compiler, not a runtime check. Pairing it with a validator such as Zod, and inferring T from the schema, closes that gap.',
      },
      {
        type: 'p',
        text: 'TypeScript 5.x adds two tools for steering inference. A const type parameter (<const T>) infers literal and readonly tuple types as if the caller had written as const. NoInfer<T>, added in 5.4, marks a parameter as “check against T, but don’t use me to infer T” — useful when a default or fallback argument should not widen the type inferred from the main argument.',
      },
      { type: 'h2', id: 'react-components', text: 'Generic React components' },
      {
        type: 'p',
        text: 'Lists, tables, selects and Kanban columns all share the same need: the component shouldn’t care what an item is, but the callbacks should know exactly what they receive. A generic props type gives you that.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import type { ReactNode } from 'react'

type ListProps<T> = {
  items: readonly T[]
  getKey: (item: T) => string
  renderItem: (item: T) => ReactNode
  onSelect?: (item: T) => void
}

export function List<T>({ items, getKey, renderItem, onSelect }: ListProps<T>) {
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)} onClick={() => onSelect?.(item)}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  )
}

// Usage: T is inferred as Product from items
// <List items={products} getKey={(p) => p.sku} renderItem={(p) => p.name} />`,
      },
      {
        type: 'p',
        text: 'One syntax trap: in a .tsx file, an arrow function written as <T>(props) => … can be parsed as JSX. Write <T,> or <T extends unknown>, or use a function declaration as above.',
      },
      { type: 'h2', id: 'when-not-to', text: 'When not to reach for generics' },
      {
        type: 'p',
        text: 'Generics have a cost: harder error messages and signatures that take longer to read. If a function only ever handles one type, use that type. If a parameter appears once, drop it. And if you find yourself writing several nested conditional types to describe a helper, consider whether a simpler API — two functions instead of one clever one — would serve callers better.',
      },
      {
        type: 'ul',
        items: [
          'Use a type parameter to link inputs to outputs; if it appears only once, you likely don’t need it.',
          'Constrain with extends to the minimum the function needs, so callers keep their precise types.',
          'Let inference do the work; pass explicit type arguments only for data the compiler can’t see.',
          'Use const type parameters for literal inference and NoInfer to stop a parameter from widening T.',
          'Generic props make reusable React components type-safe without any.',
        ],
      },
    ],
  },

  // ───────────────────────── Utility types ─────────────────────────
  {
    slug: 'typescript-utility-types-partial-pick-omit-record',
    title: 'TypeScript utility types: Partial, Required, Pick, Omit, Record, ReturnType and Awaited',
    seoTitle: 'TypeScript Utility Types: Partial, Pick, Omit, Record',
    description:
      'TypeScript utility types with real use cases: Partial, Required, Pick, Omit, Record, ReturnType and Awaited, plus the gotchas with unions.',
    published: D,
    updated: D,
    tags: ['TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'TypeScript ships a set of built-in utility types that transform one type into another. Their value is not saving keystrokes — it is keeping derived types in sync with a single source of truth. When the User type gains a field, every Pick, Omit and Partial built from it updates automatically, and the compiler points at every place that needs attention.',
      },
      { type: 'h2', id: 'one-source-of-truth', text: 'Start from one source of truth' },
      {
        type: 'p',
        text: 'A typical admin screen needs several shapes of the same entity: the full record from the API, a create payload without server-generated fields, a patch payload where everything is optional, and a lightweight preview for lists. Writing four separate types invites drift. Deriving them keeps them honest.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type User = {
  id: string
  name: string
  email: string
  role: 'admin' | 'editor' | 'viewer'
  createdAt: string
}

// Create payload: the server assigns id and createdAt
type CreateUserInput = Omit<User, 'id' | 'createdAt'>

// PATCH payload: any subset of the editable fields
type UpdateUserInput = Partial<CreateUserInput>

// List rows only need a few fields
type UserPreview = Pick<User, 'id' | 'name' | 'role'>

// Options with defaults: callers pass some, the function works with all
type ListOptions = { pageSize?: number; sortBy?: keyof User; includeArchived?: boolean }
type ResolvedListOptions = Required<ListOptions>

async function updateUser(id: string, patch: UpdateUserInput) {
  await fetch(\`/api/users/\${id}\`, { method: 'PATCH', body: JSON.stringify(patch) })
}

updateUser('u1', { role: 'editor' })     // OK
// updateUser('u1', { id: 'u2' })        // Error: 'id' does not exist in UpdateUserInput`,
      },
      { type: 'h2', id: 'partial-required', text: 'Partial and Required' },
      {
        type: 'p',
        text: 'Partial<T> makes every property optional; Required<T> removes the optional modifier from every property. Partial is the natural type for PATCH bodies and filter objects; Required fits option bags after defaults are merged in, as with ResolvedListOptions above. Two caveats. First, both are shallow: on a type with a nested address object, Partial makes address optional but not address.city. If you need deep partials, write a recursive mapped type and be deliberate about arrays. Second, an optional property is not the same as one that accepts undefined; with exactOptionalPropertyTypes enabled, TypeScript treats them differently, which matters when you distinguish “field not sent” from “field cleared”.',
      },
      { type: 'h2', id: 'pick-omit', text: 'Pick and Omit, and their union gotcha' },
      {
        type: 'p',
        text: 'Pick<T, K> keeps the listed keys; Omit<T, K> removes them. Pick constrains K to keyof T, so a typo is an error. Omit does not — its keys are any string, number or symbol — so Omit<User, \'createdAt \'> with a stray space silently omits nothing. That asymmetry is by design, but it means Omit deserves a second look in code review. As a rule of thumb, Pick suits read models (what a list needs to show) and Omit suits write models (everything except what the server owns).',
      },
      {
        type: 'p',
        text: 'The bigger trap is unions. Neither Pick nor Omit distributes over a union: Omit applied to a discriminated union operates on the keys common to all members, so you lose the variant-specific fields. A distributive version fixes it.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type Shape =
  | { kind: 'circle'; radius: number; id: string }
  | { kind: 'rect'; width: number; height: number; id: string }

type Broken = Omit<Shape, 'id'>
// { kind: 'circle' | 'rect' } — radius, width and height are gone

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never

type ShapeInput = DistributiveOmit<Shape, 'id'>
// { kind: 'circle'; radius: number } | { kind: 'rect'; width: number; height: number }`,
      },
      { type: 'h2', id: 'record', text: 'Record for lookups and exhaustive maps' },
      {
        type: 'p',
        text: 'Record<K, V> describes an object whose keys are K and values are V. Its best use is with a finite union of keys: Record<User[\'role\'], string> forces you to provide a label for every role, and adding a new role becomes a compile error everywhere a map is incomplete. That is a cheap form of exhaustiveness checking for labels, colours, permissions and column configs. Pair it with satisfies when you also want to keep the literal values of each entry instead of widening them all to V.',
      },
      {
        type: 'p',
        text: 'With Record<string, V>, be careful: indexing returns V, not V | undefined, unless noUncheckedIndexedAccess is on. For dynamic keys, a Map or that compiler flag is the safer choice.',
      },
      { type: 'h2', id: 'returntype-awaited', text: 'ReturnType, Parameters and Awaited' },
      {
        type: 'p',
        text: 'Sometimes the source of truth is a function rather than a type — a data loader, a server action or a third-party helper whose types aren’t exported. ReturnType<typeof fn> extracts what it returns, Parameters<typeof fn> gives a tuple of its arguments, and Awaited<T> unwraps a promise, recursively, the same way await does.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `async function getDashboard(userId: string, range: '7d' | '30d') {
  return { userId, range, totals: { orders: 0, revenue: 0 }, generatedAt: new Date() }
}

type DashboardPromise = ReturnType<typeof getDashboard>  // Promise<{ ... }>
type Dashboard = Awaited<ReturnType<typeof getDashboard>> // { userId: string; ... }
type DashboardArgs = Parameters<typeof getDashboard>      // [userId: string, range: '7d' | '30d']

function DashboardView(props: { data: Dashboard }) {
  return props.data.totals.revenue
}`,
      },
      {
        type: 'p',
        text: 'This keeps components aligned with the loader: change the shape returned by getDashboard and the component’s props change with it. The trade-off is that the function’s implementation now defines a public type, so for API boundaries an explicit, named return type is often clearer.',
      },
      {
        type: 'ul',
        items: [
          'Define one base type and derive the rest with Pick, Omit, Partial and Required.',
          'Partial and Required are shallow; deep variants need a custom mapped type.',
          'Omit does not check its keys and does not distribute over unions — use a DistributiveOmit for discriminated unions.',
          'Record with a union of keys gives you exhaustive maps for free.',
          'Awaited<ReturnType<typeof fn>> is the standard way to type the resolved value of an async function.',
        ],
      },
    ],
  },

  // ───────────────────────── Promise combinators ─────────────────────────
  {
    slug: 'promise-all-vs-allsettled-vs-race-vs-any',
    title: 'Promise.all vs allSettled vs race vs any: differences, errors and when to use each',
    seoTitle: 'Promise.all vs allSettled vs race vs any Explained',
    description:
      'Promise.all vs allSettled vs race vs any: how each one settles, how errors behave, empty-array edge cases, and when to use each, with TypeScript examples.',
    published: D,
    updated: D,
    tags: ['JavaScript', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'JavaScript has four static methods for combining promises, and they differ in exactly one dimension: when the combined promise settles and with what. Picking the wrong one usually doesn’t crash anything — it quietly hides errors or makes a page wait longer than it needs to. Here is how each behaves and where it fits.',
      },
      { type: 'h2', id: 'starting-point', text: 'A starting point: they don’t start or stop anything' },
      {
        type: 'p',
        text: 'All four take an iterable of promises (or plain values) and return a new promise. None of them start the work — the operations began when you called the functions that created the promises. And none of them cancel anything: when Promise.all rejects early or Promise.race picks a winner, the other operations keep running. If cancellation matters, pass an AbortSignal into the underlying calls.',
      },
      {
        type: 'p',
        text: 'This also means none of them limit concurrency. Mapping a thousand IDs to fetch calls fires a thousand requests at once, whichever combinator wraps them. Batch the input, or use a small concurrency-limiting helper, when that matters.',
      },
      { type: 'h2', id: 'promise-all', text: 'Promise.all: everything or fail fast' },
      {
        type: 'p',
        text: 'Promise.all fulfils with an array of results in input order — not completion order — once every promise fulfils. It rejects as soon as any promise rejects, with that reason, and ignores the rest. Use it when the results are all required: a page that needs the user, their permissions and their settings before it can render anything useful.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `const [user, permissions, settings] = await Promise.all([
  getUser(id),
  getPermissions(id),
  getSettings(id),
])
// Types are inferred per position: [User, Permission[], Settings]`,
      },
      {
        type: 'p',
        text: 'Running independent requests through Promise.all instead of three sequential awaits is one of the simplest latency wins available: total time is roughly the slowest request rather than the sum. The only reason to await sequentially is a real dependency between them. And if one failed request shouldn’t blank the whole page, that is a sign you want allSettled, or separate error boundaries per section, rather than all.',
      },
      { type: 'h2', id: 'promise-allsettled', text: 'Promise.allSettled: every outcome, never rejects' },
      {
        type: 'p',
        text: 'Promise.allSettled (ES2020) waits for every promise and always fulfils, with an array of objects shaped { status: \'fulfilled\', value } or { status: \'rejected\', reason }. Use it when partial success is acceptable and you need to report what failed: bulk updates, sending notifications, loading independent dashboard widgets.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `const ids = ['sku-1', 'sku-2', 'sku-3']
const results = await Promise.allSettled(ids.map((id) => publishProduct(id)))

const failed = results.flatMap((r, i) =>
  r.status === 'rejected' ? [{ id: ids[i], reason: String(r.reason) }] : [],
)

const published = results
  .filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof publishProduct>>> =>
    r.status === 'fulfilled',
  )
  .map((r) => r.value)

if (failed.length > 0) console.warn('Some products failed to publish', failed)`,
      },
      {
        type: 'p',
        text: 'The trap with allSettled is that it never throws, so a forgotten check on the results silently swallows every error. Always do something with the rejected entries.',
      },
      { type: 'h2', id: 'promise-race', text: 'Promise.race: first to settle, either way' },
      {
        type: 'p',
        text: 'Promise.race settles the same way as the first input promise to settle — fulfilled or rejected. Its classic use is a timeout around an operation that doesn’t accept an AbortSignal. Clear the timer afterwards, or it keeps the process (or a serverless function) busy until it fires. Remember too that the slow operation still runs to completion in the background; the timeout only stops you waiting for it.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(\`Timed out after \${ms}ms\`)), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

// For fetch, prefer a real abort so the request is actually cancelled:
const res = await fetch('/api/report', { signal: AbortSignal.timeout(5000) })`,
      },
      { type: 'h2', id: 'promise-any', text: 'Promise.any: first success wins' },
      {
        type: 'p',
        text: 'Promise.any (ES2021) fulfils with the first promise that fulfils and ignores rejections — unless every input rejects, in which case it rejects with an AggregateError whose errors property lists every reason. Use it for redundancy: the fastest of several mirrors, or a primary and fallback source where either answer is fine.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `async function fetchOk(url: string) {
  const res = await fetch(url, { signal: AbortSignal.timeout(3000) })
  if (!res.ok) throw new Error(\`\${url}: HTTP \${res.status}\`) // fetch doesn't reject on 4xx/5xx
  return res
}

try {
  const res = await Promise.any(['https://a.example/data', 'https://b.example/data'].map(fetchOk))
  console.log(await res.json())
} catch (err) {
  if (err instanceof AggregateError) console.error(err.errors)
}`,
      },
      {
        type: 'p',
        text: 'Note the explicit res.ok check: fetch only rejects on network failure, so without it a fast 500 response would “win” the race.',
      },
      { type: 'h2', id: 'edge-cases', text: 'Edge cases worth remembering' },
      {
        type: 'p',
        text: 'With an empty array, Promise.all and Promise.allSettled fulfil with an empty array, Promise.any rejects with an AggregateError, and Promise.race stays pending forever — a real bug if the input list can be empty. Non-promise values are treated as already fulfilled. And because each combinator attaches handlers to every input, later rejections after Promise.all has already failed do not surface as unhandled rejections.',
      },
      {
        type: 'ul',
        items: [
          'Promise.all: need every result; rejects on the first failure. Results keep input order.',
          'Promise.allSettled: want every outcome; never rejects, so you must inspect the failures.',
          'Promise.race: first to settle wins, including failures; mainly for timeouts.',
          'Promise.any: first success wins; AggregateError only if all fail.',
          'None of them cancel the losers or limit concurrency — use AbortSignal and batching for that.',
        ],
      },
    ],
  },

  // ───────────────────────── Closures ─────────────────────────
  {
    slug: 'javascript-closures-explained',
    title: 'JavaScript closures explained with practical examples: counters, memoize and stale closures in React',
    seoTitle: 'JavaScript Closures Explained with Practical Examples',
    description:
      'JavaScript closures explained with practical code: private state, counters, memoize, the var loop bug, and stale closures in React hooks.',
    published: D,
    updated: D,
    tags: ['JavaScript', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A closure is a function together with the variables it can see from the scope where it was created. That’s the whole definition, and every JavaScript function is a closure in that sense. What makes closures worth understanding is the consequence: a function keeps access to those variables even after the outer function has returned, and it sees the variables themselves, not a snapshot of their values at the time.',
      },
      { type: 'h2', id: 'lexical-scope', text: 'Lexical scope is decided where code is written' },
      {
        type: 'p',
        text: 'JavaScript resolves variable names by where a function is defined in the source, not where it’s called. When an inner function refers to a variable from an outer function, the engine keeps that variable alive for as long as the inner function can still be called. That is how private state works in JavaScript without classes.',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `function createCounter(start = 0) {
  let count = start

  return {
    increment: () => ++count,
    decrement: () => --count,
    reset: () => {
      count = start
    },
    get value() {
      return count
    },
  }
}

const a = createCounter()
const b = createCounter(10)
a.increment()
a.increment()
b.decrement()
console.log(a.value, b.value) // 2 9
// count itself is unreachable from outside`,
      },
      {
        type: 'p',
        text: 'Each call to createCounter creates a fresh scope, so a and b have independent counts. The returned methods share one scope with each other, which is why increment and value agree. Nothing outside can read or change count except through those functions — the same encapsulation a class with a private field gives you.',
      },
      { type: 'h2', id: 'memoize', text: 'Memoization: a cache only one function can see' },
      {
        type: 'p',
        text: 'Closures are the natural home for caches. A memoize helper wraps an expensive pure function and keeps a Map in its closure, so repeated calls with the same argument skip the work.',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `function memoize(fn) {
  const cache = new Map()

  return function memoized(arg) {
    if (cache.has(arg)) return cache.get(arg)
    const result = fn(arg)
    cache.set(arg, result)
    return result
  }
}

const slowSquare = (n) => {
  for (let i = 0; i < 1e7; i++) {} // simulate work
  return n * n
}

const fastSquare = memoize(slowSquare)
fastSquare(12) // computed
fastSquare(12) // returned from cache`,
      },
      {
        type: 'p',
        text: 'This version only handles a single primitive argument, which is often all you need. Two caveats: the cache grows forever unless you cap it, and object arguments are compared by reference, so a new object with the same contents is a cache miss. The same closure-held-state idea is behind debounce and throttle, which keep a timer ID between calls. In React, useMemo and useCallback play a similar role, but they remember only the most recent result per component instance, not every argument ever seen.',
      },
      { type: 'h2', id: 'loop-bug', text: 'The classic loop bug: var vs let' },
      {
        type: 'code',
        lang: 'javascript',
        code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var', i)) // var 3, var 3, var 3
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let', j)) // let 0, let 1, let 2
}`,
      },
      {
        type: 'p',
        text: 'With var there is one i for the whole function, and all three callbacks close over it; by the time they run, the loop has finished and i is 3. let creates a new binding for each iteration, so each callback captures its own j. This is the clearest demonstration that closures capture variables, not values.',
      },
      { type: 'h2', id: 'stale-closures-react', text: 'Stale closures in React' },
      {
        type: 'p',
        text: 'In a function component, every render is a new call with its own props and state. Callbacks created during a render close over that render’s values. When a callback outlives its render — inside an effect with an empty dependency array, a setInterval, or a subscription — it keeps reading old values. That is a stale closure.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useEffect, useRef, useState } from 'react'

function Ticker() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Bug: this closure captured count = 0, so it sets 1 forever
    // const id = setInterval(() => setCount(count + 1), 1000)

    // Fix 1: a functional update reads the latest state
    const id = setInterval(() => setCount((c) => c + 1), 1000)
    return () => clearInterval(id)
  }, [])

  return <p>{count}</p>
}

// Fix 2: keep the latest value in a ref when a long-lived callback must read it
function useLatest<T>(value: T) {
  const ref = useRef(value)
  useEffect(() => {
    ref.current = value
  })
  return ref
}`,
      },
      {
        type: 'p',
        text: 'Three fixes, in order of preference. Use a functional state update when you only need the previous state. Include the value in the dependency array when re-creating the effect is acceptable — the exhaustive-deps lint rule exists to catch exactly this bug. Use a ref when a long-lived listener must read the latest value without resubscribing. This pattern comes up in board UIs too: drag handlers registered once can otherwise act on the column state from the first render.',
      },
      { type: 'h2', id: 'memory', text: 'Closures and memory' },
      {
        type: 'p',
        text: 'Because closures keep variables alive, they can keep large objects alive too. An event listener that is never removed retains everything it references. Engines may also share one scope object between closures created in the same function, so a big array used by one inner function can stay in memory as long as a sibling closure exists. Remove listeners and clear timers in cleanup functions, and avoid capturing large data you don’t need.',
      },
      {
        type: 'ul',
        items: [
          'A closure is a function plus the variables in scope where it was defined.',
          'Closures capture variables, not values — the var loop bug shows it clearly.',
          'Use closures for private state, caches, debounce and throttle.',
          'In React, callbacks see the state of the render that created them; use functional updates, correct dependencies or refs.',
          'Anything a live closure references stays in memory, so clean up listeners and timers.',
        ],
      },
    ],
  },

  // ───────────────────────── satisfies ─────────────────────────
  {
    slug: 'typescript-satisfies-operator',
    title: 'The TypeScript satisfies operator: satisfies vs type annotations vs as',
    seoTitle: 'TypeScript satisfies Operator vs Type Annotation vs as',
    description:
      'TypeScript satisfies operator explained: how it differs from a type annotation and an as assertion, with config object, route map and as const examples.',
    published: D,
    updated: D,
    tags: ['TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'The satisfies operator, added in TypeScript 4.9, answers a question that annotations and assertions both handle badly: “check that this value matches a type, but let me keep the more specific type TypeScript inferred.” It is most useful for configuration objects, lookup tables and route maps — values written once as literals and read in many places.',
      },
      { type: 'h2', id: 'three-ways', text: 'Three ways to attach a type to a value' },
      {
        type: 'p',
        text: 'A type annotation (const x: T = …) checks the value against T and then makes T the variable’s type. Whatever more specific information the literal had is gone. An assertion (… as T) tells the compiler to treat the value as T; it only refuses when neither type is comparable to the other, so missing properties slip through. satisfies (… satisfies T) checks the value against T, including excess property checks, and then leaves the inferred type of the expression unchanged.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type Route = { path: string; auth: boolean }

// 1. Annotation: checked, but the keys are erased into string
const routesA: Record<string, Route> = {
  home: { path: '/', auth: false },
  dashboard: { path: '/dashboard', auth: true },
}
routesA.dashbaord // no error: any string key is allowed

// 2. Assertion: only a loose check
const home = { path: '/' } as Route // compiles, even though auth is missing

// 3. satisfies: checked, and the specific keys are kept
const routes = {
  home: { path: '/', auth: false },
  dashboard: { path: '/dashboard', auth: true },
} satisfies Record<string, Route>

routes.dashboard.path // string
// routes.dashbaord   // Error: Property 'dashbaord' does not exist
type RouteName = keyof typeof routes // 'home' | 'dashboard'`,
      },
      {
        type: 'p',
        text: 'The annotated version is valid but less useful: typos in keys compile, and you can’t derive a RouteName union from it. The asserted version is the worst of both — it hides a missing property. The satisfies version validates every entry and keeps the exact shape.',
      },
      { type: 'h2', id: 'union-values', text: 'Keeping the narrower type of each property' },
      {
        type: 'p',
        text: 'The second benefit shows up when the target type allows several shapes per property. With an annotation, every property has the full union type and you have to narrow before use. With satisfies, each property keeps the type it actually has.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type Color = string | [r: number, g: number, b: number]

const palette = {
  brand: '#2563eb',
  danger: [220, 38, 38],
} satisfies Record<string, Color>

palette.brand.toUpperCase()   // OK: brand is string
palette.danger.map((c) => c)  // OK: danger is number[]

type Method = 'GET' | 'POST' | 'PATCH'
const endpoint = { method: 'GET', url: '/api/products' } satisfies { method: Method; url: string }
const m: 'GET' = endpoint.method // the literal 'GET' is preserved by the contextual type`,
      },
      {
        type: 'p',
        text: 'With an annotation of Record<string, Color>, both properties would have the full union type, and calling toUpperCase on palette.brand would be an error until you narrowed it with a typeof check. That narrowing is pure noise when the value is a literal sitting a few lines above.',
      },
      { type: 'h2', id: 'as-const-satisfies', text: 'as const satisfies for fixed configuration' },
      {
        type: 'p',
        text: 'Combining as const with satisfies gives readonly, literal types and validation at once. This is a good fit for column definitions, feature flags, permission tables and status maps — anywhere the value never changes at runtime and other types are derived from it.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type ColumnConfig = { field: string; header: string; sortable?: boolean; width?: number }

export const productColumns = [
  { field: 'sku', header: 'SKU', sortable: true, width: 140 },
  { field: 'name', header: 'Name', sortable: true },
  { field: 'stock', header: 'Stock', width: 100 },
] as const satisfies readonly ColumnConfig[]

type ProductField = (typeof productColumns)[number]['field'] // 'sku' | 'name' | 'stock'

// Also handy for framework config files:
// import type { NextConfig } from 'next'
// export default { reactStrictMode: true } satisfies NextConfig`,
      },
      {
        type: 'p',
        text: 'Note the order: as const comes first, then satisfies. And because as const makes arrays readonly, the target type needs readonly too, or the check fails.',
      },
      { type: 'h2', id: 'limits', text: 'What satisfies does not do' },
      {
        type: 'p',
        text: 'satisfies is purely a compile-time check. It emits no code, so it says nothing about data that arrives at runtime — a JSON response checked with satisfies is not validated, because the literal you are checking is not the data you will receive. It also applies to expressions, not declarations: you can’t attach it to a function declaration, but you can wrap an arrow function and get contextual typing for its parameters, as in const handler = (async (req) => …) satisfies Handler, where req is inferred from Handler. Finally, it needs TypeScript 4.9 or later in your editor and build tools; current versions of Babel, SWC and esbuild all parse it.',
      },
      { type: 'h2', id: 'when-to-use-which', text: 'When to use which' },
      {
        type: 'p',
        text: 'Use satisfies for literal values whose exact shape you want to keep: config objects, maps, constant tables. Use an annotation when you want the wider type on purpose — mutable state that will later hold other values of that type, public function return types, and anything at an API boundary where you want the contract, not the current implementation, to be the type. A let with satisfies is usually a mistake, because the variable keeps the narrow inferred type and later assignments of other valid values fail.',
      },
      {
        type: 'p',
        text: 'Use as sparingly, for facts the compiler genuinely can’t know: the element type returned by a DOM query, or a value you have already validated by other means. For JSON from the network, a runtime validator is the honest alternative to as.',
      },
      {
        type: 'ul',
        items: [
          'Annotation: checks, then widens the value to the annotated type.',
          'as: barely checks, and can hide missing properties — use for facts the compiler can’t see.',
          'satisfies: checks (including excess properties) and keeps the inferred type.',
          'as const satisfies T gives readonly literals plus validation for fixed config.',
          'Keep annotations for mutable variables and public API boundaries.',
        ],
      },
    ],
  },

  // ───────────────────────── type vs interface ─────────────────────────
  {
    slug: 'typescript-type-vs-interface',
    title: 'TypeScript type vs interface: the real differences and a clear recommendation',
    seoTitle: 'TypeScript Type vs Interface: Real Differences',
    description:
      'TypeScript type vs interface: the differences that matter (declaration merging, unions, extends vs &, index signatures) and which one to use.',
    published: D,
    updated: D,
    tags: ['TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'For describing a plain object shape, type aliases and interfaces are nearly interchangeable, which is exactly why the question keeps coming up. The differences are real but narrow, and knowing them turns a style debate into a quick decision. Here are the ones that actually affect code, followed by a recommendation.',
      },
      { type: 'h2', id: 'what-only-types-do', text: 'What only type aliases can do' },
      {
        type: 'p',
        text: 'An interface can only describe the shape of an object, including callable and constructable objects. A type alias can name any type: unions, intersections, tuples, primitives, template literal types, mapped types and conditional types. Discriminated unions — the backbone of state machines, API results and reducer actions — can only be expressed with type.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type Status = 'idle' | 'loading' | 'success' | 'error'
type Result<T> = { ok: true; value: T } | { ok: false; error: Error }
type Pair = [key: string, value: number]
type EventName = \`on\${Capitalize<'click' | 'focus'>}\` // 'onClick' | 'onFocus'
type ReadonlyDeep<T> = { readonly [K in keyof T]: ReadonlyDeep<T[K]> }

// None of these can be written as an interface.`,
      },
      {
        type: 'p',
        text: 'Interfaces can still appear inside those types — a union of two interfaces is perfectly fine — but the union itself has to be named with a type alias.',
      },
      { type: 'h2', id: 'declaration-merging', text: 'What only interfaces can do: declaration merging' },
      {
        type: 'p',
        text: 'Two interface declarations with the same name in the same scope merge into one. Two type aliases with the same name are a duplicate identifier error. Merging is what lets you augment types you don’t own: adding a property to Window, extending a library’s theme type, or adding fields to a framework’s module declarations. The same mechanism powers module augmentation: inside a declare module block for a package, you reopen one of its exported interfaces and add the fields your app relies on.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `// global.d.ts
declare global {
  interface Window {
    analytics?: { track(event: string, props?: Record<string, unknown>): void }
  }
}
export {}

// Anywhere in the app:
window.analytics?.track('product_viewed', { sku: 'sku-1' })`,
      },
      {
        type: 'p',
        text: 'Merging is also a liability in application code. If two files accidentally declare an interface with the same name in the global scope, they merge silently instead of erroring. In modules this rarely happens, but it is one reason some teams prefer type for their own types.',
      },
      { type: 'h2', id: 'extends-vs-intersection', text: 'extends vs intersection' },
      {
        type: 'p',
        text: 'Interfaces compose with extends; type aliases compose with &. They behave differently when properties conflict. extends checks that the new interface is compatible with the base and reports an error at the declaration. An intersection never errors: conflicting properties are combined, and incompatible ones become never, which surfaces later and somewhere less obvious.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `type Base = { id: string }

type WithNumericId = Base & { id: number }
// No error here — but WithNumericId['id'] is never

interface NumericId extends Base {
  id: number
}
// Error: Interface 'NumericId' incorrectly extends interface 'Base'.
//   Types of property 'id' are incompatible.

// Implicit index signatures: object type aliases are assignable to Record, interfaces are not
type PointT = { x: number; y: number }
interface PointI { x: number; y: number }
declare function logFields(fields: Record<string, unknown>): void

const t: PointT = { x: 1, y: 2 }
const i: PointI = { x: 1, y: 2 }
logFields(t) // OK
// logFields(i) // Error: Index signature for type 'string' is missing in type 'PointI'`,
      },
      {
        type: 'p',
        text: 'The TypeScript team’s performance notes also recommend interfaces with extends over large intersections, because the compiler can cache relationships between named interfaces. For typical application types the difference is not noticeable; it matters in very large codebases and heavily layered library types. Editor hovers and error messages differ a little too: an interface is always shown by its name, while a complex intersection may be expanded inline, which makes errors longer to read.',
      },
      { type: 'h2', id: 'index-signatures', text: 'The index signature difference' },
      {
        type: 'p',
        text: 'The last example above shows a subtle one. An object type alias gets an implicit index signature, so it is assignable to Record<string, unknown>. An interface does not, because it could be augmented later with properties of any type. This shows up when passing typed objects to generic helpers for logging, serialisation or query-string building. The fix is either a type alias or widening the helper’s parameter to object.',
      },
      { type: 'h2', id: 'recommendation', text: 'A clear recommendation' },
      {
        type: 'p',
        text: 'For application code — React props, API payloads, state, utility-derived types — default to type. It covers every case, including the unions you will inevitably need, and one keyword means no decision per declaration. Use interface when you specifically want what only it offers: augmenting global or third-party declarations, public library types that consumers are meant to extend, and class-heavy hierarchies where extends gives better errors at the declaration.',
      },
      {
        type: 'p',
        text: 'The official handbook leans the other way and suggests interface until you need type features; that is also a reasonable default. What matters more is consistency. The @typescript-eslint/consistent-type-definitions rule enforces whichever you choose, so reviews never spend time on it.',
      },
      {
        type: 'ul',
        items: [
          'Only type aliases express unions, tuples, mapped, conditional and template literal types.',
          'Only interfaces merge, which is how you augment Window or library types.',
          'extends reports conflicts at the declaration; & silently produces never.',
          'Object type aliases are assignable to Record<string, unknown>; interfaces are not.',
          'Default to type in app code, use interface for augmentation and extensible public APIs, and enforce the choice with a lint rule.',
        ],
      },
    ],
  },

  // ───────────────────────── Array methods ─────────────────────────
  {
    slug: 'javascript-array-methods-map-filter-reduce',
    title: 'JavaScript array methods: map, filter, reduce, find, some, every, flatMap and the ES2023 immutable methods',
    seoTitle: 'JavaScript Array Methods: map, filter, reduce and More',
    description:
      'JavaScript array methods with practical examples: map, filter, reduce, find, some, every, flatMap, and the ES2023 immutable methods toSorted and toSpliced.',
    published: D,
    updated: D,
    tags: ['JavaScript', 'TypeScript', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Array methods are where most data transformation in a frontend codebase happens: shaping API responses for tables, deriving counts for a dashboard, grouping cards into board columns. Knowing exactly what each one returns, and which ones mutate, prevents a whole class of bugs — especially in React, where mutating state in place breaks re-renders.',
      },
      { type: 'h2', id: 'map-filter', text: 'map and filter: transform and select' },
      {
        type: 'p',
        text: 'map returns a new array of the same length with each element transformed. filter returns a new array containing the elements for which the callback returns a truthy value. Neither changes the original. They chain naturally, and for readability that usually beats a single clever reduce. Both pass the index and the whole array as extra arguments, which is occasionally useful and a classic trap with [\'1\', \'2\', \'3\'].map(parseInt), where the index becomes the radix and the result is [1, NaN, NaN].',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `const orders = [
  { id: 'o1', customer: 'acme', total: 1200, status: 'paid', items: ['sku-1', 'sku-2'] },
  { id: 'o2', customer: 'globex', total: 300, status: 'pending', items: ['sku-3'] },
  { id: 'o3', customer: 'acme', total: 450, status: 'paid', items: ['sku-2'] },
]

const paidTotals = orders.filter((o) => o.status === 'paid').map((o) => o.total)
// [1200, 450]

const revenue = orders.reduce((sum, o) => sum + o.total, 0)
// 1950

const totalByCustomer = orders.reduce((acc, o) => {
  acc[o.customer] = (acc[o.customer] ?? 0) + o.total
  return acc
}, {})
// { acme: 1650, globex: 300 }`,
      },
      { type: 'h2', id: 'reduce', text: 'reduce: fold into anything' },
      {
        type: 'p',
        text: 'reduce walks the array carrying an accumulator and returns whatever the accumulator ends up as — a number, an object, a Map. Always pass an initial value. Without one, reduce uses the first element as the accumulator, which changes the callback’s types, and on an empty array it throws a TypeError. Mutating the accumulator you created inside reduce, as above, is fine; it’s a fresh object nobody else holds. Spreading a new object on every iteration instead looks more “immutable” but turns the loop quadratic for large inputs.',
      },
      {
        type: 'p',
        text: 'For grouping, ES2024 added Object.groupBy and Map.groupBy, which replace the most common reduce pattern: Object.groupBy(orders, (o) => o.status) returns an object of arrays keyed by status. Check your runtime and TypeScript lib settings before using them.',
      },
      { type: 'h2', id: 'find-some-every', text: 'find, some, every: questions with early exit' },
      {
        type: 'p',
        text: 'find returns the first matching element or undefined; findIndex returns its index or -1. findLast and findLastIndex (ES2023) search from the end, which is handy for “most recent” lookups in chronological lists. some returns true if any element matches, every returns true if all do, and all of these stop as soon as the answer is known. That makes them better than filter(...).length > 0, which always walks the whole array.',
      },
      {
        type: 'code',
        lang: 'javascript',
        code: `orders.find((o) => o.total > 1000)?.id      // 'o1'
orders.findLast((o) => o.customer === 'acme') // the o3 object
orders.some((o) => o.status === 'pending')   // true
orders.every((o) => o.items.length > 0)      // true

;[].some(() => true)   // false
;[].every(() => false) // true — vacuous truth

// flatMap: map then flatten one level
const skus = orders.flatMap((o) => o.items) // ['sku-1', 'sku-2', 'sku-3', 'sku-2']
const uniqueSkus = [...new Set(skus)]       // ['sku-1', 'sku-2', 'sku-3']

// flatMap can map and filter in one pass
const bigOrderIds = orders.flatMap((o) => (o.total > 400 ? [o.id] : [])) // ['o1', 'o3']`,
      },
      {
        type: 'p',
        text: 'The empty-array results matter in validation code: every on an empty list returns true, so “all selected rows are valid” passes when nothing is selected. Check the length explicitly when that’s wrong for your case.',
      },
      { type: 'h2', id: 'immutable-es2023', text: 'Sorting without mutation: the ES2023 methods' },
      {
        type: 'p',
        text: 'sort, reverse and splice mutate the array in place, and sort also returns the same array, which makes the mutation easy to miss. ES2023 added copying counterparts: toSorted, toReversed, toSpliced, and with(index, value) for replacing one element. They return a new array and leave the original alone, which is exactly what React state updates need.',
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `const prices = [30, 5, 120, 15]

prices.toSorted((a, b) => a - b) // [5, 15, 30, 120]
prices.toReversed()              // [15, 120, 5, 30]
prices.toSpliced(1, 1)           // [30, 120, 15]
prices.with(0, 35)               // [35, 5, 120, 15]
prices                           // still [30, 5, 120, 15]

;[10, 1, 2].sort()               // [1, 10, 2] — default sort compares strings

// In React state updates:
// setRows((rows) => rows.toSorted((a, b) => a.name.localeCompare(b.name)))

// TypeScript 5.5+ infers the type predicate here, so the result is number[]
const ids = [1, undefined, 3].filter((x) => x !== undefined)`,
      },
      {
        type: 'p',
        text: 'Two reminders from that snippet. The default sort converts elements to strings, so numbers always need a comparator. And TypeScript needs "lib" to include ES2023 or later (ESNext works) to know about these methods; they are supported in current evergreen browsers and Node 20+.',
      },
      { type: 'h2', id: 'pitfalls', text: 'Common pitfalls' },
      {
        type: 'p',
        text: 'forEach ignores returned promises, so an async callback inside it isn’t awaited; use for…of for sequential work or Promise.all with map for parallel work. map with a callback that has no return statement produces an array of undefined. And chaining several methods walks the array several times — negligible for hundreds or thousands of items, but for very large datasets the better fix is usually to filter and sort on the server, which is how grids over hundreds of thousands of rows stay responsive. Finally, the copying methods are shallow: toSorted returns a new array, but the objects inside are the same references, so mutating one of them still mutates state.',
      },
      {
        type: 'ul',
        items: [
          'map, filter, flatMap, reduce and the to* methods return new values; sort, reverse and splice mutate.',
          'Always give reduce an initial value; prefer Object.groupBy for grouping where available.',
          'find, some and every exit early; every on an empty array is true.',
          'Use toSorted, toReversed, toSpliced and with for immutable updates in React state.',
          'Pass a comparator to sort numbers, and don’t use forEach with async callbacks.',
        ],
      },
    ],
  },
]
