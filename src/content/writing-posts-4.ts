/**
 * Fourth batch — everyday React and Next.js App Router techniques: request
 * cancellation, typed UI state, state management, Server Components, Server
 * Actions, error boundaries, infinite scroll, forms and code splitting.
 */
import type { Post } from './writing'

const D = '2026-12-08'

export const BATCH_4: Post[] = [
  // ───────────────────────── useEffect + AbortController ─────────────────────────
  {
    slug: 'react-useeffect-abortcontroller-race-conditions',
    title: 'Cancel stale requests in React: useEffect cleanup, AbortController and race conditions',
    seoTitle: 'React useEffect Race Conditions: Fix with AbortController',
    description:
      'Why fetching in useEffect causes race conditions, and how to fix them with cleanup functions, AbortController, ignore flags and timeouts.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'JavaScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A product page fetches details for the selected id. The user clicks product A, then quickly product B. Request A is slow, request B is fast — so B renders first, then A lands and overwrites it. The screen now says “Product B” in the header and shows product A’s data. This is a race condition, and it appears any time an effect starts async work that can outlive the props it was started with.',
      },
      { type: 'h2', id: 'why-it-happens', text: 'Why fetching in useEffect races' },
      {
        type: 'p',
        text: 'Every time the dependencies change, React runs the effect again, which starts a new request. The old request is not cancelled automatically — it keeps running, and when it resolves it calls setState like any other. Network responses do not arrive in the order they were sent, so the last response to arrive wins, not the last request made.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// ❌ Buggy: a slow earlier response can overwrite a newer one
useEffect(() => {
  fetch(\`/api/products/\${id}\`)
    .then((res) => res.json())
    .then((data) => setProduct(data))
}, [id])`,
      },
      {
        type: 'p',
        text: 'The fix lives in the effect’s cleanup function. React calls cleanup before re-running the effect with new dependencies and when the component unmounts. That is exactly the moment the previous request becomes stale.',
      },
      { type: 'h2', id: 'abortcontroller', text: 'Cancel the request with AbortController' },
      {
        type: 'p',
        text: 'AbortController is a browser API that fetch understands natively. Pass controller.signal to fetch, call controller.abort() in cleanup, and the stale request is cancelled: fetch rejects with a DOMException named AbortError, and no setState runs for it.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useEffect, useState } from 'react'

type Product = { id: string; name: string; price: number }

export function ProductDetails({ id }: { id: string }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    setError(null)

    fetch(\`/api/products/\${id}\`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
        return res.json() as Promise<Product>
      })
      .then(setProduct)
      .catch((err: unknown) => {
        // An aborted request is expected, not an error to show the user
        if (err instanceof DOMException && err.name === 'AbortError') return
        setError(err instanceof Error ? err.message : 'Something went wrong')
      })

    return () => controller.abort()   // runs before the next effect and on unmount
  }, [id])

  if (error) return <p role='alert'>{error}</p>
  if (!product) return <p>Loading…</p>
  return <h1>{product.name}</h1>
}`,
      },
      {
        type: 'p',
        text: 'Aborting also cancels the response body. If the abort happens while res.json() is still reading, that promise rejects with the same AbortError, which the catch above already ignores.',
      },
      {
        type: 'p',
        text: 'Notice that the effect also clears the previous error when id changes. Each run of the effect describes one request for one id, and its cleanup ends that request’s influence on the component. Thinking of every effect as “start something, and say how to stop it” prevents most race conditions before they are written.',
      },
      { type: 'h2', id: 'ignore-flag', text: 'When you can’t abort: the ignore flag' },
      {
        type: 'p',
        text: 'Not every async function accepts a signal — an SDK call, a Web Worker message or a third-party client may not. In that case you cannot stop the work, but you can stop listening to it. A local boolean captured by the effect does the job:',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `useEffect(() => {
  let ignore = false

  sdk.getProduct(id).then((data) => {
    if (!ignore) setProduct(data)    // only the latest effect may update state
  })

  return () => { ignore = true }
}, [id])`,
      },
      {
        type: 'p',
        text: 'This prevents the stale update, but the request still completes and still costs bandwidth and server time. Prefer AbortController whenever the API supports a signal, and use the flag as the fallback.',
      },
      { type: 'h2', id: 'strict-mode', text: 'Strict Mode and the “double fetch”' },
      {
        type: 'p',
        text: 'In development, React Strict Mode mounts each component, runs its effects, cleans them up and runs them again. With the pattern above you will see two requests in the Network tab and the first one marked as cancelled. That is the point: Strict Mode is checking that your cleanup works. It does not happen in production builds, and you should not disable Strict Mode to hide it.',
      },
      { type: 'h2', id: 'timeouts', text: 'Timeouts and passing signals down' },
      {
        type: 'p',
        text: 'Modern browsers also provide AbortSignal.timeout(ms), which creates a signal that aborts on its own (with a TimeoutError rather than an AbortError). If you need both a timeout and a cleanup abort, AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]) combines them — check your browser support targets before relying on it.',
      },
      {
        type: 'p',
        text: 'When your fetch logic lives in a helper such as getProduct(id), give the helper a signal parameter and forward it to fetch. Data libraries follow the same idea: TanStack Query, for example, passes a signal into your query function so it can cancel outdated queries for you.',
      },
      { type: 'h2', id: 'takeaways', text: 'Takeaways' },
      {
        type: 'ul',
        items: [
          'Any effect that starts async work needs a cleanup that cancels it or ignores its result.',
          'Use AbortController for fetch; treat AbortError as a normal outcome, not a failure.',
          'Use an ignore flag for APIs that don’t accept a signal.',
          'Two requests in development under Strict Mode are expected and prove your cleanup works.',
          'For anything beyond simple cases, a data-fetching library handles cancellation, caching and retries for you.',
        ],
      },
    ],
  },

  // ───────────────────────── Discriminated unions for UI state ─────────────────────────
  {
    slug: 'typescript-discriminated-unions-react-state',
    title: 'Model loading, success and error state in React with TypeScript discriminated unions',
    seoTitle: 'TypeScript Discriminated Unions for React State',
    description:
      'Replace isLoading/error/data flags with a TypeScript discriminated union so impossible UI states can’t compile, with useReducer and exhaustive checks.',
    published: D,
    updated: D,
    tags: ['TypeScript', 'React'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Most React components that load data start with three pieces of state: isLoading, error and data. It looks harmless, but three independent values allow eight combinations, and only a few of them make sense. Discriminated unions let TypeScript describe exactly the states your UI can be in — and refuse to compile code that reaches for data that might not exist.',
      },
      { type: 'h2', id: 'boolean-soup', text: 'The problem with separate booleans' },
      {
        type: 'p',
        text: 'With separate fields, nothing stops isLoading being true while error is set, or data being left over from a previous request after a failure. Each component then has to guess which field wins, and the guesses drift apart. The type of data is also always T | undefined, so every access needs a check even in branches where it obviously exists.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// ❌ Eight possible combinations, most of them meaningless
const [isLoading, setIsLoading] = useState(false)
const [error, setError] = useState<Error | null>(null)
const [data, setData] = useState<Order[] | undefined>()`,
      },
      { type: 'h2', id: 'the-union', text: 'One union, one status field' },
      {
        type: 'p',
        text: 'A discriminated union is a union of object types that share a literal “tag” property. Here the tag is status. Each member carries only the fields that make sense in that state: data exists only on success, error only on error.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error }

function render(state: AsyncState<Order[]>) {
  if (state.status === 'success') {
    return state.data.length    // ✅ data is Order[] here, no undefined check
  }
  // state.data                 // ❌ compile error: not every member has data
}`,
      },
      {
        type: 'p',
        text: 'Checking the tag narrows the type. Inside the success branch TypeScript knows state is the success member, so data is fully typed. Outside it, TypeScript won’t let you touch data at all. The impossible combinations simply cannot be expressed.',
      },
      {
        type: 'p',
        text: 'Narrowing works anywhere TypeScript can follow control flow: if statements, switch, early returns and the && operator in JSX. It also helps across components. A child that only makes sense once data has loaded can type its prop as Extract<AsyncState<Order[]>, { status: \'success\' }>, which forces the parent to narrow before rendering it.',
      },
      { type: 'h2', id: 'use-reducer', text: 'Driving it with useReducer' },
      {
        type: 'p',
        text: 'A reducer pairs naturally with a union: every transition is a named action, and each case returns a complete, valid state. You can’t forget to clear the error when a retry starts, because the loading state has no error field to leave behind.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `type Action<T> =
  | { type: 'start' }
  | { type: 'resolve'; data: T }
  | { type: 'reject'; error: Error }

function asyncReducer<T>(_state: AsyncState<T>, action: Action<T>): AsyncState<T> {
  switch (action.type) {
    case 'start':   return { status: 'loading' }
    case 'resolve': return { status: 'success', data: action.data }
    case 'reject':  return { status: 'error', error: action.error }
  }
}

export function Orders() {
  const [state, dispatch] = useReducer(asyncReducer<Order[]>, { status: 'idle' })

  async function load() {
    dispatch({ type: 'start' })
    try {
      const res = await fetch('/api/orders')
      if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
      dispatch({ type: 'resolve', data: await res.json() })
    } catch (e) {
      dispatch({ type: 'reject', error: e instanceof Error ? e : new Error(String(e)) })
    }
  }

  switch (state.status) {
    case 'idle':    return <button onClick={load}>Load orders</button>
    case 'loading': return <p>Loading…</p>
    case 'error':   return <p role='alert'>{state.error.message} <button onClick={load}>Retry</button></p>
    case 'success': return <OrderTable orders={state.data} />
  }
}`,
      },
          {
        type: 'p',
        text: 'There is no default branch in either switch. The reducer declares its return type, so if a case were missing TypeScript would report that the function doesn’t always return an AsyncState. The component has no return annotation, and returning undefined is valid for a component, so a missing case there would slip through silently. That is what the next technique fixes.',
      },
      { type: 'h2', id: 'exhaustive', text: 'Exhaustiveness checks with never' },
      {
        type: 'p',
        text: 'Unions pay off most when they change. Say you later add { status: \'empty\' }. Every switch that doesn’t handle it should fail to compile, not silently render nothing. A tiny helper that accepts never makes that happen: if a case is missing, the leftover member isn’t assignable to never and TypeScript reports an error at that line.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `export function assertNever(value: never): never {
  throw new Error(\`Unhandled state: \${JSON.stringify(value)}\`)
}

switch (state.status) {
  case 'idle':    /* … */ break
  case 'loading': /* … */ break
  case 'success': /* … */ break
  case 'error':   /* … */ break
  default:        assertNever(state)   // errors if a new status is added
}`,
      },
      { type: 'h2', id: 'variations', text: 'Useful variations' },
      {
        type: 'ul',
        items: [
          'Keep stale data while refetching: add a { status: \'refreshing\'; data: T } member so a table can stay visible with a spinner on top.',
          'Model form submission the same way: idle, submitting, submitted, failed — each with only the fields it needs.',
          'Data libraries such as TanStack Query already expose a status field shaped like this; narrowing on it works the same way.',
          'The same shape works for API results: { ok: true; data: T } | { ok: false; error: string } is easy to serialize and easy to narrow.',
          'The tag doesn’t have to be called status. kind and type are common; what matters is that it is a string literal on every member.',
        ],
      },
      {
        type: 'note',
        text: 'Rule of thumb: if you find yourself writing isLoading && !error && data, the state wants to be a discriminated union. Name the states your UI can actually be in, give each one only the data it owns, and let the compiler enforce the rest. The few extra lines of types pay for themselves the first time a new state is added.',
      },
    ],
  },

  // ───────────────────────── Context vs Zustand vs Redux Toolkit ─────────────────────────
  {
    slug: 'react-context-vs-zustand-vs-redux-toolkit',
    title: 'React Context vs Zustand vs Redux Toolkit: how to choose state management',
    seoTitle: 'React Context vs Zustand vs Redux Toolkit: Which to Use',
    description:
      'When React Context is enough, when Zustand fits better, and when Redux Toolkit earns its structure — with code for each and a simple decision guide.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Zustand', 'Redux'],
    draft: false,
    body: [
      {
        type: 'p',
        text: '“Which state management library should we use?” is usually the wrong first question. The better one is: what kind of state is this? Once you separate server data, URL state, local UI state and genuinely shared client state, the choice between Context, Zustand and Redux Toolkit becomes much smaller — and often unnecessary.',
      },
      { type: 'h2', id: 'kinds-of-state', text: 'First, sort your state' },
      {
        type: 'ul',
        items: [
          'Server state — products, orders, users. It lives on a server and needs caching, refetching and invalidation. Use a data library (TanStack Query, RTK Query, SWR) or Server Components, not a global store.',
          'URL state — filters, tabs, pagination. Put it in search params so it survives reloads and can be shared.',
          'Local UI state — an open dropdown, a draft input. Keep it in useState next to where it is used.',
          'Shared client state — the current theme, a multi-step wizard, a cart before checkout, editor selections. This is what Context, Zustand and Redux are for.',
        ],
      },
      {
        type: 'p',
        text: 'Once server state moves into a data library, the amount of “global state” left is usually small. That changes which tool is worth its cost.',
      },
      { type: 'h2', id: 'react-context', text: 'React Context: dependency injection, not a store' },
      {
        type: 'p',
        text: 'Context passes a value down the tree without prop drilling. It is built in and perfect for values that change rarely: theme, locale, the signed-in user, a feature-flag client. Its limitation is re-rendering: when the provider’s value changes, every component that reads that context re-renders, even if it only uses one field. There is no built-in way to subscribe to part of a context value.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { createContext, use, useMemo, useState } from 'react'

type Theme = 'light' | 'dark'
const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void } | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  const value = useMemo(() => ({ theme, setTheme }), [theme])
  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme() {
  const ctx = use(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider')
  return ctx
}`,
      },
      {
        type: 'p',
        text: 'In React 19 you can render the context itself as the provider and read it with use(). Splitting a large context into several smaller ones helps with re-renders, but if you find yourself doing that a lot, you want a store.',
      },
      { type: 'h2', id: 'zustand', text: 'Zustand: a small store with selectors' },
      {
        type: 'p',
        text: 'Zustand gives you a store as a hook. Components select the slice they need and only re-render when that slice changes. There is no provider to wrap, very little boilerplate, and actions are plain functions on the store.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { create } from 'zustand'
import { useShallow } from 'zustand/react/shallow'

type CartItem = { id: string; qty: number }
type CartState = {
  items: CartItem[]
  add: (id: string) => void
  remove: (id: string) => void
}

export const useCart = create<CartState>()((set) => ({
  items: [],
  add: (id) => set((s) => ({ items: [...s.items, { id, qty: 1 }] })),
  remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
}))

// Re-renders only when the count changes
const count = useCart((s) => s.items.length)

// Selecting several fields as an object? Wrap it in useShallow
const { add, remove } = useCart(useShallow((s) => ({ add: s.add, remove: s.remove })))`,
      },
      {
        type: 'p',
        text: 'In Zustand v5, a selector that returns a new object or array on every call can cause an infinite render loop; useShallow compares the result shallowly and prevents it. In Next.js, a module-level store is shared across requests on the server, so for state that must be per-request, the Zustand docs recommend creating the store inside a provider instead.',
      },
      { type: 'h2', id: 'redux-toolkit', text: 'Redux Toolkit: structure for large teams' },
      {
        type: 'p',
        text: 'Redux Toolkit is the modern way to write Redux. createSlice generates action creators and uses Immer so reducers can be written as “mutations”. You get a single, predictable flow of actions, excellent DevTools with time-travel debugging, middleware, and RTK Query for server state in the same package.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { configureStore, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] as { id: string; qty: number }[] },
  reducers: {
    added(state, action: PayloadAction<string>) {
      state.items.push({ id: action.payload, qty: 1 })   // Immer makes this safe
    },
  },
})

export const { added } = cartSlice.actions
export const store = configureStore({ reducer: { cart: cartSlice.reducer } })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()`,
      },
      {
        type: 'p',
        text: 'The cost is more concepts and more files. That cost pays off when many developers touch the same state, when you need to trace exactly which action changed what, or when complex flows benefit from middleware.',
      },
      {
        type: 'p',
        text: 'Zustand and Redux share one property that matters more than API style: components subscribe with selectors, so a change to the cart doesn’t re-render a component that only reads the user’s name. That is the main practical difference from Context, and it is why moving fast-changing values out of a large Context is often the first performance fix in a growing app.',
      },
      { type: 'h2', id: 'decision-guide', text: 'A simple decision guide' },
      {
        type: 'ul',
        items: [
          'Value changes rarely and is read widely (theme, auth user, locale): Context.',
          'Shared state that changes often, read by many components, small-to-medium app: Zustand.',
          'Large app, many contributors, complex flows, strong need for DevTools and conventions: Redux Toolkit.',
          'Data that comes from an API: a server-state library first, whatever you pick for the rest.',
          'Mixing is fine — Context for theme plus Zustand for an editor is a common, sensible combination.',
        ],
      },
    ],
  },

  // ───────────────────────── Server vs Client Components ─────────────────────────
  {
    slug: 'nextjs-server-vs-client-components',
    title: 'React Server Components vs Client Components in the Next.js App Router',
    seoTitle: 'Next.js Server vs Client Components: When to Use Which',
    description:
      'How Server and Client Components differ in the Next.js App Router, where to put use client, and patterns that keep your JavaScript bundle small.',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'In the Next.js App Router every component is a Server Component unless you say otherwise. That default is the biggest shift from the Pages Router, and most confusion about the App Router comes down to one question: which components need to run in the browser, and where should that boundary go?',
      },
      { type: 'h2', id: 'what-they-are', text: 'What each kind of component is' },
      {
        type: 'p',
        text: 'A Server Component renders only on the server. Its code is never sent to the browser, so it adds nothing to your JavaScript bundle. It can be async, read from a database or the file system directly, and use secrets safely. What it cannot do is anything interactive: no useState, no useEffect, no event handlers, no browser APIs.',
      },
      {
        type: 'p',
        text: 'A Client Component is the React component you already know. It is pre-rendered to HTML on the server for the first load, then its JavaScript is sent to the browser and hydrated so it can respond to the user. You opt in with the \'use client\' directive at the top of a file.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/products/[id]/page.tsx — a Server Component (the default)
import { db } from '@/lib/db'
import { AddToCartButton } from './add-to-cart-button'

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await db.product.findUnique({ where: { id } })   // runs on the server only
  if (!product) return null

  return (
    <article>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <AddToCartButton productId={product.id} />   {/* the only interactive part */}
    </article>
  )
}`,
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/products/[id]/add-to-cart-button.tsx
'use client'
import { useState } from 'react'

export function AddToCartButton({ productId }: { productId: string }) {
  const [added, setAdded] = useState(false)
  return (
    <button onClick={() => { /* call an API or Server Action with productId */ setAdded(true) }}>
      {added ? 'Added' : 'Add to cart'}
    </button>
  )
}`,
      },
      { type: 'h2', id: 'when-to-use', text: 'When to use which' },
      {
        type: 'ul',
        items: [
          'Server Component: fetching data, reading from a database or CMS, using API keys, rendering static content, large dependencies (markdown parsers, syntax highlighters) whose output is just HTML.',
          'Client Component: state and effects, event handlers (onClick, onChange), browser APIs (localStorage, IntersectionObserver, window), and libraries that depend on them.',
          'Context providers must be Client Components, because createContext only works on the client.',
        ],
      },
      { type: 'h2', id: 'use-client-boundary', text: 'How the use client boundary works' },
      {
        type: 'p',
        text: '\'use client\' marks an entry point, not a single component. Everything that file imports also becomes part of the client bundle. That is why putting it at the top of a page or layout is costly: the whole subtree, and every library it imports, ships to the browser. Push the directive down to the smallest interactive leaf — a button, a search box, a chart — and keep pages and layouts as Server Components.',
      },
      {
        type: 'p',
        text: 'Props crossing from a Server Component into a Client Component must be serializable: strings, numbers, plain objects, arrays, Dates and promises are fine; functions and class instances are not. The exception is Server Actions, which can be passed because they are references to server functions.',
      },
      {
        type: 'p',
        text: 'A common surprise is that Client Components still render on the server for the first request. \'use client\' doesn’t mean “client-only”; it means “this code also ships to the browser and hydrates there”. Code that reads window at module level or during render will still fail on the server, so browser-only work belongs in effects or event handlers. Keeping that rule in mind avoids most hydration errors.',
      },
      { type: 'h2', id: 'children-pattern', text: 'Passing Server Components through Client Components' },
      {
        type: 'p',
        text: 'A Client Component cannot import a Server Component, but it can render one passed in as children or another prop. The server renders that content first and the client component just places it. This is how you wrap server-rendered content in an interactive shell such as a modal, tabs or a collapsible sidebar.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// collapsible.tsx
'use client'
import { useState } from 'react'

export function Collapsible({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <section>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>{title}</button>
      {open && children}
    </section>
  )
}

// page.tsx (Server Component)
<Collapsible title='Specifications'>
  <ProductSpecs id={id} />   {/* still a Server Component, rendered on the server */}
</Collapsible>`,
      },
      { type: 'h2', id: 'keep-secrets-server', text: 'Keeping server code on the server' },
      {
        type: 'p',
        text: 'Environment variables without the NEXT_PUBLIC_ prefix are not exposed to the browser, but a shared helper file can still be imported into a Client Component by accident. Add import \'server-only\' at the top of modules that touch the database or secrets; the build then fails if client code imports them. The client-only package does the reverse for browser-only modules.',
      },
      { type: 'h2', id: 'checklist', text: 'Checklist' },
      {
        type: 'ul',
        items: [
          'Start every component as a Server Component and add \'use client\' only when the build tells you it needs hooks or events.',
          'Put \'use client\' on leaves, not on pages or layouts.',
          'Fetch data in Server Components and pass plain, serializable props down.',
          'Use the children pattern to nest server content inside interactive wrappers.',
          'Mark sensitive modules with server-only.',
        ],
      },
    ],
  },

  // ───────────────────────── Server Actions + Zod ─────────────────────────
  {
    slug: 'nextjs-server-actions-forms-zod',
    title: 'Next.js Server Actions with forms and Zod validation',
    seoTitle: 'Next.js Server Actions Form Validation with Zod',
    description:
      'Build a Next.js form with a Server Action and Zod: validate on the server, return field errors with useActionState and show a pending state.',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'TypeScript', 'Zod'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Server Actions let a form post straight to a server function, without writing an API route or a fetch call. Combined with Zod on the server and useActionState on the client, you get validated input, per-field error messages and a pending state — and the form still submits before JavaScript has loaded.',
      },
      { type: 'h2', id: 'what-is-a-server-action', text: 'What a Server Action is' },
      {
        type: 'p',
        text: 'A Server Action is an async function marked with \'use server\'. Next.js gives it an endpoint behind the scenes. When you pass it to a form’s action prop, submitting the form sends the FormData to the server and runs the function there. You can define actions inline in Server Components, but a separate actions.ts file with \'use server\' at the top keeps them reusable and importable from Client Components.',
      },
      { type: 'h2', id: 'schema', text: 'Define the schema once' },
      {
        type: 'p',
        text: 'The examples use Zod 4. A schema describes the shape and rules of the input, and z.infer gives you the TypeScript type for free, so the validation rules and the type can never drift apart.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// app/contact/schema.ts
import { z } from 'zod'

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.email('Enter a valid email address'),
  message: z.string().trim().min(10, 'Message should be at least 10 characters').max(2000),
})

export type ContactInput = z.infer<typeof contactSchema>`,
      },
      { type: 'h2', id: 'the-action', text: 'Validate inside the action' },
      {
        type: 'p',
        text: 'FormData values arrive as strings (or files), so convert them to a plain object and run safeParse. On failure, return the field errors instead of throwing; the form will render them. On success, do the work, then revalidate or redirect.',
      },
      {
        type: 'p',
        text: 'If the action changes data shown elsewhere — a list of messages on an admin page, say — call revalidatePath(\'/admin/messages\') or revalidateTag before redirecting, so the next render doesn’t show stale cached data.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// app/contact/actions.ts
'use server'
import { z } from 'zod'
import { redirect } from 'next/navigation'
import { contactSchema } from './schema'

export type ContactState = {
  errors?: Partial<Record<'name' | 'email' | 'message', string[]>>
  message?: string
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData))

  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors }
  }

  try {
    await saveMessage(parsed.data)   // your database or email call; parsed.data is typed
  } catch {
    return { message: 'Could not send your message. Please try again.' }
  }

  redirect('/contact/thanks')        // call redirect outside try/catch
}`,
      },
      {
        type: 'note',
        text: 'In Zod 3 the equivalent of z.flattenError(parsed.error) is parsed.error.flatten(). Also note that redirect works by throwing internally, so don’t call it inside a try block whose catch would swallow it.',
      },
      { type: 'h2', id: 'use-action-state', text: 'Wire it to the form with useActionState' },
      {
        type: 'p',
        text: 'useActionState, from React 19, wraps the action so it receives the previous state and returns the next one. It gives you the current state, a wrapped action to pass to the form, and an isPending flag.',
      },
      {
        type: 'p',
        text: 'isPending is true from the moment the form is submitted until the action’s result has been applied, which makes it the right flag for disabling the button and preventing double submissions. If a deeply nested submit button needs the pending state without props, useFormStatus from react-dom reads it from the closest parent form.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/contact/contact-form.tsx
'use client'
import { useActionState } from 'react'
import { sendContact, type ContactState } from './actions'

const initialState: ContactState = {}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(sendContact, initialState)

  return (
    <form action={formAction} noValidate>
      <label htmlFor='name'>Name</label>
      <input id='name' name='name' aria-describedby='name-error' />
      <p id='name-error'>{state.errors?.name?.[0]}</p>

      <label htmlFor='email'>Email</label>
      <input id='email' name='email' type='email' aria-describedby='email-error' />
      <p id='email-error'>{state.errors?.email?.[0]}</p>

      <label htmlFor='message'>Message</label>
      <textarea id='message' name='message' aria-describedby='message-error' />
      <p id='message-error'>{state.errors?.message?.[0]}</p>

      {state.message && <p role='alert'>{state.message}</p>}
      <button disabled={isPending}>{isPending ? 'Sending…' : 'Send'}</button>
    </form>
  )
}`,
      },
      {
        type: 'p',
        text: 'One detail to know: in React 19, a form whose action is a function has its uncontrolled fields reset after the action finishes — including when the action returned validation errors. To keep what the user typed, return the submitted values in the state and use them as defaultValue, or validate on the client as well so most errors never reach the server.',
      },
      { type: 'h2', id: 'client-validation', text: 'Validating on the client too' },
      {
        type: 'p',
        text: 'Because the schema is plain TypeScript, the same contactSchema can run in the browser. Validating on blur or submit before calling the action gives instant feedback and saves a round trip for obvious mistakes, while the server check remains the source of truth. react-hook-form with zodResolver is one way to do this; for a small form, calling contactSchema.safeParse in the submit handler before the action runs is enough.',
      },
      { type: 'h2', id: 'security', text: 'Treat every action as a public endpoint' },
      {
        type: 'p',
        text: 'Anyone can call a Server Action with any payload, not just through your form. Validation on the server is mandatory even when the client validates too, and each action should check authentication and authorization itself rather than relying on the page being protected.',
      },
      { type: 'h2', id: 'summary', text: 'Summary' },
      {
        type: 'ul',
        items: [
          'Keep the Zod schema in its own file so the server and, if you want, the client can share it.',
          'Use safeParse and return field errors; reserve thrown errors for real failures.',
          'useActionState gives you state, the form action and isPending in one hook.',
          'Revalidate (revalidatePath or revalidateTag) after mutations that change displayed data; call redirect last.',
          'Always authenticate and validate inside the action itself.',
        ],
      },
    ],
  },

  // ───────────────────────── App Router error handling ─────────────────────────
  {
    slug: 'nextjs-app-router-error-handling',
    title: 'Error handling in the Next.js App Router: error.tsx, global-error.tsx and not-found.tsx',
    seoTitle: 'Next.js App Router Error Handling: error.tsx & not-found',
    description:
      'How error.tsx, global-error.tsx and not-found.tsx work in the Next.js App Router, which errors each one catches, and how to recover with reset().',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'The App Router turns error handling into a file convention. Instead of wrapping components in error boundaries by hand, you drop special files into route folders and Next.js wires them up. Three files cover most needs: error.tsx for unexpected errors in a route segment, global-error.tsx for errors in the root layout, and not-found.tsx for missing resources. The details of what each one catches are where people get tripped up.',
      },
      { type: 'h2', id: 'error-tsx', text: 'error.tsx: a boundary per route segment' },
      {
        type: 'p',
        text: 'An error.tsx file in a route folder wraps that segment’s page (and its children) in a React error boundary. If rendering throws, the error UI replaces the page content while the layouts above it stay mounted and interactive — the navigation bar keeps working. Error boundaries must be Client Components, so the file needs \'use client\'.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/dashboard/error.tsx
'use client'
import { useEffect } from 'react'

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Send to your error reporting service
    console.error(error)
  }, [error])

  return (
    <div role='alert'>
      <h2>Something went wrong loading the dashboard.</h2>
      <button onClick={() => reset()}>Try again</button>
    </div>
  )
}`,
      },
      {
        type: 'p',
        text: 'reset() re-renders the segment inside the boundary. That helps when the error came from something transient on the client. If the failure came from server-side data, re-rendering alone may not refetch it; calling router.refresh() inside a startTransition alongside reset() asks the server to render the segment again.',
      },
      { type: 'h2', id: 'what-it-catches', text: 'What error.tsx does and doesn’t catch' },
      {
        type: 'ul',
        items: [
          'It catches errors thrown while rendering the page and nested segments, including errors thrown by async Server Components.',
          'It does not catch errors in the layout.tsx of the same segment, because the boundary sits inside that layout. Put an error.tsx in the parent folder to cover a layout.',
          'It does not catch errors thrown in event handlers or other async callbacks. Handle those with try/catch and state, as you would in any React app.',
          'Errors thrown in Server Actions surface to the nearest boundary, but expected failures (validation, “email taken”) are better returned as values than thrown.',
        ],
      },
      {
        type: 'p',
        text: 'In production, errors thrown in Server Components are sent to the client with a generic message and a digest — a hash you can match against server logs. This avoids leaking internals. Don’t design an error UI that depends on error.message coming from the server.',
      },
      {
        type: 'p',
        text: 'To make the digest useful, log server errors with enough context to search for them. Next.js also supports an instrumentation.ts file with an onRequestError hook for reporting server errors centrally, which pairs well with showing the digest to users as a reference they can quote to support.',
      },
      { type: 'h2', id: 'global-error', text: 'global-error.tsx: the last line of defence' },
      {
        type: 'p',
        text: 'Because app/error.tsx sits inside the root layout, it can’t catch errors in the root layout itself. That is what app/global-error.tsx is for. When it activates it replaces the root layout entirely, so it must render its own <html> and <body> tags. Keep it simple and dependency-free; it only shows when something is seriously broken.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/global-error.tsx
'use client'

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang='en'>
      <body>
        <h1>Something went wrong</h1>
        {error.digest && <p>Reference: {error.digest}</p>}
        <button onClick={() => reset()}>Try again</button>
      </body>
    </html>
  )
}`,
      },
      { type: 'h2', id: 'not-found', text: 'not-found.tsx and notFound()' },
      {
        type: 'p',
        text: 'A missing product is not an error, it’s a 404. Call notFound() from next/navigation when a lookup comes back empty. Rendering stops, the nearest not-found.tsx is shown, and Next.js sends a 404 status and a noindex robots tag so search engines don’t index the empty page. app/not-found.tsx also handles any URL that matches no route.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/products/[id]/page.tsx
import { notFound } from 'next/navigation'

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  if (!product) notFound()          // no return needed; it throws internally

  return <h1>{product.name}</h1>
}

// app/products/[id]/not-found.tsx
import Link from 'next/link'

export default function ProductNotFound() {
  return (
    <div>
      <h2>Product not found</h2>
      <Link href='/products'>Back to all products</Link>
    </div>
  )
}`,
      },
      {
        type: 'p',
        text: 'Like redirect(), notFound() works by throwing a special error, so don’t call it inside a try block whose catch swallows everything.',
      },
      {
        type: 'p',
        text: 'Choosing between the two is about intent. If the user asked for something that doesn’t exist, call notFound(). If something that should have worked failed, let it throw and let error.tsx handle it.',
      },
      { type: 'h2', id: 'layering', text: 'A sensible setup' },
      {
        type: 'ul',
        items: [
          'app/global-error.tsx — minimal, self-contained fallback for root layout failures.',
          'app/error.tsx — friendly generic error page with a retry button.',
          'error.tsx in important sections (dashboard, checkout) so one failing area doesn’t take out the whole page.',
          'app/not-found.tsx plus segment-level not-found.tsx where a tailored 404 helps (products, posts).',
          'Report errors from each boundary’s useEffect to your logging service, including the digest.',
        ],
      },
    ],
  },

  // ───────────────────────── Infinite scroll ─────────────────────────
  {
    slug: 'react-infinite-scroll-intersection-observer',
    title: 'Infinite scroll in React with IntersectionObserver, no library needed',
    seoTitle: 'Infinite Scroll in React with IntersectionObserver',
    description:
      'Build infinite scroll in React with IntersectionObserver and a sentinel element: cursor paging, avoiding duplicate loads, errors and accessibility.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Infinite scroll used to mean a scroll listener that measured scrollTop on every frame. IntersectionObserver makes it much simpler and cheaper: put an empty element after the last item, ask the browser to tell you when it comes into view, and load the next page. No library, no scroll math.',
      },
      { type: 'h2', id: 'how-it-works', text: 'The sentinel pattern' },
      {
        type: 'p',
        text: 'IntersectionObserver calls you back when an element starts or stops intersecting a root — the viewport by default. The browser does the geometry itself and notifies you asynchronously, so none of your code runs on every scroll event. The callback receives a list of entries; with a single observed element, entries[0].isIntersecting tells you whether it is currently in view. The element you observe is called a sentinel: an invisible div after the list. When it becomes visible, the user is near the end, so you fetch more.',
      },
      {
        type: 'p',
        text: 'rootMargin lets you trigger early. A value like \'400px\' grows the root’s bounds by 400 pixels, so loading starts before the user actually hits the bottom and new items are usually ready by the time they get there.',
      },
      { type: 'h2', id: 'data-hook', text: 'A small data hook with cursor paging' },
      {
        type: 'p',
        text: 'Keep the fetching logic separate from the observer. This hook assumes an API that returns items and a nextCursor, which is null on the last page. A ref guards against starting a second request while one is in flight — state alone isn’t enough, because the observer can fire again before React re-renders.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { useCallback, useRef, useState } from 'react'

type Page<T> = { items: T[]; nextCursor: string | null }

export function useInfiniteList<T>(fetchPage: (cursor: string | null) => Promise<Page<T>>) {
  const [items, setItems] = useState<T[]>([])
  const [cursor, setCursor] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const loadingRef = useRef(false)
  const [isLoading, setIsLoading] = useState(false)

  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMore) return
    loadingRef.current = true
    setIsLoading(true)
    setError(null)
    try {
      const page = await fetchPage(cursor)
      setItems((prev) => [...prev, ...page.items])
      setCursor(page.nextCursor)
      setHasMore(page.nextCursor !== null)
    } catch (e) {
      setError(e instanceof Error ? e : new Error('Failed to load'))
    } finally {
      loadingRef.current = false
      setIsLoading(false)
    }
  }, [cursor, hasMore, fetchPage])

  return { items, hasMore, isLoading, error, loadMore }
}`,
      },
      { type: 'h2', id: 'observer', text: 'Observing the sentinel' },
      {
        type: 'p',
        text: 'The effect creates an observer, watches the sentinel, and disconnects in cleanup. It re-subscribes when loadMore changes (after each page, because the cursor changed). If the sentinel is still visible after a page loads — for example, a short first page on a tall screen — the new observer fires immediately and loads the next one, which fills the screen without extra code.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useCallback, useEffect, useRef } from 'react'

export function ProductFeed() {
  const fetchPage = useCallback(async (cursor: string | null) => {
    const res = await fetch(\`/api/products?limit=30\${cursor ? \`&cursor=\${cursor}\` : ''}\`)
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
    return res.json()
  }, [])
  const { items, hasMore, isLoading, error, loadMore } = useInfiniteList(fetchPage)
  const sentinelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sentinelRef.current
    if (!el || !hasMore || error) return
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) loadMore() },
      { rootMargin: '400px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [loadMore, hasMore, error])

  return (
    <>
      <ul>{items.map((p: { id: string; name: string }) => <li key={p.id}>{p.name}</li>)}</ul>
      {isLoading && <p aria-live='polite'>Loading more…</p>}
      {error && <button onClick={loadMore}>Couldn’t load more. Retry</button>}
      {hasMore ? <div ref={sentinelRef} aria-hidden /> : <p>You’ve reached the end.</p>}
    </>
  )
}`,
      },
      {
        type: 'p',
        text: 'Stopping observation on error matters: without it, a failing endpoint would be retried in a tight loop every time the sentinel is visible. Showing a retry button hands control back to the user.',
      },
      {
        type: 'p',
        text: 'Two guards work together against duplicate loads: the ref stops overlapping requests, and because the cursor lives in state, each new loadMore asks for the page after the one just received. Deduplicating items by id when appending is a cheap extra safety net if your API can ever return overlapping pages.',
      },
      { type: 'h2', id: 'scroll-containers', text: 'Inside a scrollable container' },
      {
        type: 'p',
        text: 'If the list scrolls inside a fixed-height panel rather than the page, pass that element as root: new IntersectionObserver(callback, { root: containerRef.current, rootMargin: \'400px\' }). Without it, the observer measures against the viewport, and the sentinel can be “visible” while hidden inside the panel’s overflow.',
      },
      {
        type: 'p',
        text: 'Callback refs are an alternative to the effect. React 19 lets a callback ref return a cleanup function, so you can create the observer when the sentinel mounts and disconnect it when it unmounts in one place. The effect version is easier to follow when the observer depends on several values, which is why it is used here.',
      },
      { type: 'h2', id: 'production-tips', text: 'Things to get right in production' },
      {
        type: 'ul',
        items: [
          'Use cursor (keyset) pagination on the API. Offset paging can skip or duplicate rows when items are inserted while the user scrolls.',
          'Accessibility: announce loading with aria-live, and consider a visible “Load more” button as an alternative — keyboard and screen-reader users can’t easily reach a footer below an endless feed.',
          'Preserve position: if users open an item and come back, store the loaded pages or cursor so the list doesn’t restart at the top.',
          'Very long feeds keep thousands of DOM nodes alive. Combine infinite loading with list virtualization once the item count grows large.',
          'For data-heavy admin tables, a grid with server-side row loading is often a better fit than a hand-rolled feed.',
        ],
      },
    ],
  },

  // ───────────────────────── react-hook-form + Zod ─────────────────────────
  {
    slug: 'react-hook-form-zod-typescript',
    title: 'Type-safe React forms with react-hook-form and Zod',
    seoTitle: 'zodResolver: React Hook Form + Zod + TypeScript Guide',
    description:
      'Use zodResolver to validate React Hook Form with Zod in TypeScript: schemas, error messages, number fields, cross-field rules and server errors.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Zod', 'Forms'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'react-hook-form keeps form state out of React state as much as possible, so typing in a field doesn’t re-render the whole form. Zod describes what valid data looks like. Connect the two with zodResolver and you get one schema that drives validation, error messages and the TypeScript type of your submit handler.',
      },
      { type: 'h2', id: 'install', text: 'Setup' },
      {
        type: 'code',
        lang: 'bash',
        code: `npm install react-hook-form zod @hookform/resolvers`,
      },
      {
        type: 'p',
        text: '@hookform/resolvers contains adapters for several validation libraries; zodResolver is the one for Zod. Recent versions of the resolvers package support both Zod 3 and Zod 4. The examples below use Zod 4 syntax.',
      },
      {
        type: 'p',
        text: 'Why not validate by hand? Hand-written checks spread rules across change handlers and duplicate the type definition. With a schema, the rules live in one place, the TypeScript type is derived from them, and the same schema can validate the request again on the server.',
      },
      { type: 'h2', id: 'basic-form', text: 'A schema-driven form' },
      {
        type: 'p',
        text: 'Define the schema, infer the type from it, and pass zodResolver(schema) to useForm. register connects each input by name; handleSubmit runs validation first and only calls your function with data that passed.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const productSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  sku: z.string().regex(/^[A-Z0-9-]+$/, 'Use capitals, digits and dashes'),
  price: z.number({ error: 'Enter a price' }).positive('Price must be above 0'),
  email: z.email('Enter a valid email'),
})

type ProductForm = z.infer<typeof productSchema>

export function ProductEditor() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
    defaultValues: { name: '', sku: '', email: '' },
  })

  async function onSubmit(data: ProductForm) {
    // data is fully typed and already validated
    await fetch('/api/products', { method: 'POST', body: JSON.stringify(data) })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <input {...register('name')} aria-invalid={!!errors.name} />
      {errors.name && <p role='alert'>{errors.name.message}</p>}

      <input {...register('sku')} aria-invalid={!!errors.sku} />
      {errors.sku && <p role='alert'>{errors.sku.message}</p>}

      <input type='number' step='0.01' {...register('price', { valueAsNumber: true })} />
      {errors.price && <p role='alert'>{errors.price.message}</p>}

      <input type='email' {...register('email')} />
      {errors.email && <p role='alert'>{errors.email.message}</p>}

      <button disabled={isSubmitting}>{isSubmitting ? 'Saving…' : 'Save'}</button>
    </form>
  )
}`,
      },
      {
        type: 'p',
        text: 'A few things happen here without extra code. errors is typed from the schema, so errors.price exists and a typo such as errors.prise is a compile error. isSubmitting stays true while the async onSubmit runs, which is enough to disable the button and stop double submissions. And because inputs are registered rather than controlled, typing doesn’t re-render the form on every keystroke; it re-renders when form state you read, such as errors, changes.',
      },
      { type: 'h2', id: 'numbers', text: 'Number inputs and valueAsNumber' },
      {
        type: 'p',
        text: 'HTML inputs always produce strings. register(\'price\', { valueAsNumber: true }) converts the value before validation, so the schema can use z.number(). An empty field becomes NaN, which z.number() rejects, so the “Enter a price” message appears. The alternative is z.coerce.number(), but coercion makes the schema’s input type differ from its output type, which complicates useForm’s generics. valueAsNumber keeps a single type.',
      },
      { type: 'h2', id: 'cross-field', text: 'Cross-field rules with refine' },
      {
        type: 'p',
        text: 'Rules that compare fields belong on the object. refine receives the whole value; path tells react-hook-form which field should show the error.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `const passwordSchema = z
  .object({
    password: z.string().min(8, 'At least 8 characters'),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, {
    message: 'Passwords don’t match',
    path: ['confirm'],          // shows under the confirm field
  })`,
      },
      {
        type: 'p',
        text: 'The object-level refine runs only after the individual fields are valid, so the mismatch message won’t appear while the password itself is still too short. That is usually the behaviour users expect: one clear message at a time, attached to the field they need to fix. If you need several cross-field issues at once, superRefine lets you add each issue with its own path.',
      },
      { type: 'h2', id: 'controlled-inputs', text: 'Controlled components with Controller' },
      {
        type: 'p',
        text: 'register works with native inputs and components that forward a ref to one. Custom selects, date pickers and comboboxes that expose value and onChange instead need Controller (or the useController hook), which feeds them the field state and still runs the same Zod validation.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { Controller } from 'react-hook-form'

<Controller
  name='category'
  control={control}
  render={({ field, fieldState }) => (
    <>
      <CategorySelect value={field.value} onChange={field.onChange} onBlur={field.onBlur} />
      {fieldState.error && <p role='alert'>{fieldState.error.message}</p>}
    </>
  )}
/>`,
      },
      {
        type: 'p',
        text: 'When one part of the form depends on another — showing a tax ID field only for business customers, for example — read the value with useWatch. Using it in a small child component means only that component re-renders when the watched value changes.',
      },
      { type: 'h2', id: 'server-errors', text: 'Showing errors from the server' },
      {
        type: 'p',
        text: 'Some rules can only be checked on the server, such as “this SKU already exists”. Use setError to attach the server’s answer to a field, or to a root key for errors that aren’t about one field.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `async function onSubmit(data: ProductForm) {
  const res = await fetch('/api/products', { method: 'POST', body: JSON.stringify(data) })
  if (res.status === 409) {
    setError('sku', { message: 'This SKU already exists' })
    return
  }
  if (!res.ok) {
    setError('root.serverError', { message: 'Could not save. Please try again.' })
  }
}

// render: {errors.root?.serverError && <p role='alert'>{errors.root.serverError.message}</p>}`,
      },
      { type: 'h2', id: 'tips', text: 'Tips' },
      {
        type: 'ul',
        items: [
          'Always pass defaultValues; it avoids uncontrolled-to-controlled warnings and makes reset() predictable.',
          'After loading an existing record, call reset(values) so the form starts from server data and isDirty reflects real edits.',
          'Choose when to validate with the mode option: onSubmit (default), onBlur, onChange or onTouched.',
          'Share the schema with the server and validate again there — client validation is for user experience, not security.',
          'Use the inferred type everywhere (API calls, tests) instead of writing the form type by hand.',
        ],
      },
    ],
  },

  // ───────────────────────── Code splitting ─────────────────────────
  {
    slug: 'nextjs-code-splitting-next-dynamic',
    title: 'Code splitting in Next.js with next/dynamic and React.lazy',
    seoTitle: 'Next.js Code Splitting with next/dynamic and React.lazy',
    description:
      'Lazy load heavy components in Next.js with next/dynamic and React.lazy: loading states, ssr: false, named exports and loading on interaction.',
    published: D,
    updated: D,
    tags: ['Next.js', 'React', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Next.js already splits your JavaScript by route, so visiting /about doesn’t download the code for /dashboard. But within a page, every Client Component you import is bundled together. If a page imports a chart library, a rich-text editor or a map that most visitors never open, they all pay for it. Lazy loading those components moves their code into separate chunks that download only when needed.',
      },
      { type: 'h2', id: 'what-to-split', text: 'What is worth splitting' },
      {
        type: 'ul',
        items: [
          'Heavy components below the fold or behind an interaction: charts, editors, maps, video players.',
          'Modals, drawers and dialogs that start closed.',
          'Components that only some users see: admin tools, feature-flagged UI.',
          'Not small, always-visible UI. Splitting a button adds a network round trip for no gain.',
        ],
      },
      {
        type: 'p',
        text: 'Server Components don’t need this. Their code never reaches the browser, so lazy loading them doesn’t shrink the bundle. Code splitting is about Client Components and the libraries they import.',
      },
      { type: 'h2', id: 'next-dynamic', text: 'next/dynamic' },
      {
        type: 'p',
        text: 'next/dynamic combines React.lazy and Suspense in one call and adds a loading option. Pass it a function that returns a dynamic import(); the bundler sees that import and puts the module in its own chunk.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import dynamic from 'next/dynamic'

// Default export
const SalesChart = dynamic(() => import('./sales-chart'), {
  loading: () => <div style={{ height: 320 }}>Loading chart…</div>,
})

// Named export: resolve to the component you want
const RichEditor = dynamic(() => import('./rich-editor').then((m) => m.RichEditor), {
  loading: () => <p>Loading editor…</p>,
})

export function ReportPanel() {
  return <SalesChart />
}`,
      },
      {
        type: 'p',
        text: 'Give the loading placeholder the same size as the real component. Otherwise content jumps when the chunk arrives, which hurts Cumulative Layout Shift.',
      },
      { type: 'h2', id: 'ssr-false', text: 'Skipping server rendering with ssr: false' },
      {
        type: 'p',
        text: 'Some libraries touch window or document as soon as they are imported, which breaks server pre-rendering. ssr: false tells Next.js to render only the loading placeholder on the server and load the component in the browser. In the App Router this option is only allowed inside Client Components; using it in a Server Component is a build error. The usual fix is a small client wrapper file.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// components/map-client.tsx
'use client'
import dynamic from 'next/dynamic'

export const StoreMap = dynamic(() => import('./store-map'), {
  ssr: false,
  loading: () => <div style={{ height: 400 }} aria-busy='true' />,
})

// app/stores/page.tsx (Server Component) can now render <StoreMap />`,
      },
      {
        type: 'p',
        text: 'Reach for ssr: false only when a component truly can’t render on the server. The server then sends only the placeholder, so that content is missing from the initial HTML, appears later and is invisible to crawlers that don’t run JavaScript. If the problem is a single browser API call, moving it into an effect is usually the better fix.',
      },
      { type: 'h2', id: 'on-interaction', text: 'Loading on interaction' },
      {
        type: 'p',
        text: 'A dynamic component’s chunk is requested when it first renders. So the simplest way to load on demand is to not render it until it is needed — for example, only render the modal when it is open. To hide the delay, you can start the download a moment earlier, on hover or focus, by calling the same import() yourself; the bundler serves both from the same chunk.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import dynamic from 'next/dynamic'
import { useState } from 'react'

const loadExportDialog = () => import('./export-dialog')
const ExportDialog = dynamic(loadExportDialog)

export function ExportButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        onMouseEnter={loadExportDialog}   // warm the chunk
        onFocus={loadExportDialog}
        onClick={() => setOpen(true)}
      >
        Export
      </button>
      {open && <ExportDialog onClose={() => setOpen(false)} />}
    </>
  )
}`,
      },
      { type: 'h2', id: 'react-lazy', text: 'React.lazy and Suspense' },
      {
        type: 'p',
        text: 'React.lazy works in Next.js Client Components too. It expects a module with a default export and must be rendered inside a Suspense boundary, which shows the fallback while the chunk loads. Use it when you want one Suspense boundary to cover several lazy components, or in code shared with a non-Next React app. next/dynamic is more convenient when you want ssr: false or a per-component loading option.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { lazy, Suspense } from 'react'

const Analytics = lazy(() => import('./analytics-panel'))

export function Dashboard() {
  return (
    <Suspense fallback={<p>Loading analytics…</p>}>
      <Analytics />
    </Suspense>
  )
}`,
      },
      {
        type: 'p',
        text: 'Both approaches produce the same kind of separate chunk; they differ only in how loading states and server rendering are configured.',
      },
      { type: 'h2', id: 'pitfalls', text: 'Pitfalls and checks' },
      {
        type: 'ul',
        items: [
          'Call dynamic() and lazy() at module top level, not inside a component, or a new lazy component is created on every render.',
          'The import path must be a string literal the bundler can see; a path built at runtime can’t be split.',
          'If the same module is also imported normally elsewhere on the page, it stays in the main bundle and splitting achieves nothing.',
          'Don’t lazy load what is visible immediately on load — the Largest Contentful Paint element in particular.',
          'Measure before and after with a bundle analyzer and Lighthouse, so you know a split actually helped.',
        ],
      },
    ],
  },
]
