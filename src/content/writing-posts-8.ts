/**
 * Eighth batch — React in depth: memoization, useReducer, custom hooks,
 * accessible modals, Suspense streaming, testing, React 19 and re-renders.
 */
import type { Post } from './writing'

const D = '2026-12-12'

export const BATCH_8: Post[] = [
  // ───────────────────────── useMemo vs useCallback ─────────────────────────
  {
    slug: 'usememo-vs-usecallback-when-to-use',
    title: 'useMemo vs useCallback: what they cache, when they help, and what the React Compiler changes',
    seoTitle: 'useMemo vs useCallback: When to Use Each in React',
    description:
      'useMemo vs useCallback explained: what each hook caches, when memoization pays off, when it is wasted work, and how the React Compiler changes the picture.',
    published: D,
    updated: D,
    tags: ['React', 'Performance', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'useMemo and useCallback are two of the most overused hooks in React codebases, and also two of the most misunderstood. They often get added “for performance” with nothing downstream that benefits. This article covers what each one caches, when they help, when they are overhead, and how the React Compiler shifts the default.',
      },
      { type: 'h2', id: 'what-each-caches', text: 'What each hook actually caches' },
      {
        type: 'p',
        text: 'useMemo caches the result of a calculation between renders. You pass a function and a dependency array; React calls the function on the first render and then returns the stored result until one of the dependencies changes, compared with Object.is. useCallback caches a function itself, not its result. In fact useCallback(fn, deps) is equivalent to useMemo(() => fn, deps) — it exists because caching a function is common enough to deserve a shorter name.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { memo, useCallback, useMemo, useState } from 'react'

type Product = { id: string; name: string; price: number }

const ProductRow = memo(function ProductRow({
  product,
  onSelect,
}: {
  product: Product
  onSelect: (id: string) => void
}) {
  return (
    <li>
      <button type="button" onClick={() => onSelect(product.id)}>
        {product.name}
      </button>
    </li>
  )
})

export function ProductList({ products, query }: { products: Product[]; query: string }) {
  const [selected, setSelected] = useState<string | null>(null)

  // Cached value: re-filters only when products or query change
  const visible = useMemo(() => {
    const q = query.toLowerCase()
    return products.filter((p) => p.name.toLowerCase().includes(q))
  }, [products, query])

  // Cached function identity: lets memo(ProductRow) skip re-rendering
  const handleSelect = useCallback((id: string) => setSelected(id), [])

  return (
    <>
      <p>Selected: {selected ?? 'none'}</p>
      <ul>
        {visible.map((p) => (
          <ProductRow key={p.id} product={p} onSelect={handleSelect} />
        ))}
      </ul>
    </>
  )
}`,
      },
      {
        type: 'p',
        text: 'Neither hook is a semantic guarantee. React may discard cached values in some cases, so code must still be correct if the calculation runs again. In development with Strict Mode, React also calls the useMemo function twice to surface impure calculations.',
      },
      { type: 'h2', id: 'referential-equality', text: 'The real job: stable references' },
      {
        type: 'p',
        text: 'Every render creates new objects, arrays and functions. Two arrow functions with identical bodies are still different values, so anything that compares by reference sees a change. That matters in exactly three places: a child wrapped in memo, which skips rendering only if every prop is equal by Object.is; a dependency array of useEffect, useMemo or useCallback; and a context value, where a new object re-renders every consumer.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// memo(Chart) is defeated: a new object and a new function on every render
<Chart options={{ stacked: true }} onHover={(point) => setPoint(point)} />

// Stable: hoist constants out of the component, cache the handler
const CHART_OPTIONS = { stacked: true }

const handleHover = useCallback((point: Point) => setPoint(point), [])
<Chart options={CHART_OPTIONS} onHover={handleHover} />`,
      },
      {
        type: 'p',
        text: 'This is why useCallback on its own does nothing useful. If the function is passed to a plain DOM element or a child that isn’t memoized, its identity is never compared, and the hook is pure cost.',
      },
      { type: 'h2', id: 'when-it-helps', text: 'When memoization pays off' },
      {
        type: 'ul',
        items: [
          'An expensive calculation: filtering, sorting or grouping thousands of items, or deriving a tree from a flat list, that would otherwise run on every keystroke.',
          'A prop passed to a memo-wrapped child that is costly to render, such as a large list row, a chart or a grid cell renderer.',
          'A value used as a dependency of an effect, where a new reference would re-run the effect and re-fetch or re-subscribe.',
          'A context provider value, so consumers re-render only when the data changes rather than whenever the provider’s parent renders.',
        ],
      },
      {
        type: 'p',
        text: 'Expensive is relative: filtering a few hundred items is usually trivial, and useMemo itself isn’t free. Data-heavy screens, like product tables or boards with hundreds of cards, are where the cost shows.',
      },
      { type: 'h2', id: 'when-it-doesnt', text: 'When it’s wasted work' },
      {
        type: 'p',
        text: 'Skip it for cheap calculations, for primitives (a string or number is already compared by value), and for handlers passed only to DOM elements. Also watch for memoization that never hits: if a dependency is an object recreated every render, the cache is invalidated every time and you’ve added work. The fix there is upstream — stabilise the dependency or depend on its primitive fields instead.',
      },
      {
        type: 'p',
        text: 'Before reaching for either hook, measure with the React DevTools Profiler. If a component renders often but cheaply, leave it alone. Restructuring often beats memoizing: moving state into the component that uses it, or passing slow subtrees as children, removes the re-render instead of caching around it.',
      },
      { type: 'h2', id: 'react-compiler', text: 'How the React Compiler changes this' },
      {
        type: 'p',
        text: 'The React Compiler is a build-time tool, distributed as babel-plugin-react-compiler, that analyses components and hooks and inserts memoization automatically. It caches values, callbacks and JSX at a finer granularity than most people write by hand, including after early returns, where hooks cannot be called. It is opt-in, not on by default: in Next.js you install the plugin and set reactCompiler: true in next.config, or use compilationMode: \'annotation\' to compile only functions marked with the "use memo" directive.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// next.config.ts  (after: npm install -D babel-plugin-react-compiler)
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,
}

export default nextConfig`,
      },
      {
        type: 'p',
        text: 'The compiler relies on code following the Rules of React: pure render, no mutation of props or state, hooks called unconditionally. When it can’t prove a component is safe, it skips that component and leaves it as written. A "use no memo" directive opts a single function out while you debug. Existing useMemo and useCallback calls keep working. With the compiler on, new code can mostly skip manual memoization and keep the hooks as an escape hatch for precise control, such as an effect dependency that must stay stable.',
      },
      {
        type: 'note',
        text: 'Takeaway: useMemo caches a result, useCallback caches a function. Both only pay off when something compares references — memo children, dependency arrays, context values — or when a calculation is measurably slow. Profile first; with the React Compiler enabled, let it handle the routine cases.',
      },
    ],
  },

  // ───────────────────────── useReducer + TypeScript ─────────────────────────
  {
    slug: 'react-usereducer-complex-state',
    title: 'React useReducer with TypeScript: typed actions for complex state',
    seoTitle: 'React useReducer with TypeScript: Typed Actions Guide',
    description:
      'React useReducer with TypeScript: model complex state with typed action unions, exhaustive reducers and lazy init, and know when to pick it over useState.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'useState is the right default for most component state. It starts to strain when several pieces of state change together, when the next state depends on the previous one in non-trivial ways, or when update logic is spread across half a dozen handlers. useReducer moves that logic into one pure function, and with TypeScript discriminated unions the compiler checks every transition. This is a practical guide to using it well.',
      },
      { type: 'h2', id: 'state-and-actions', text: 'Model the state and the actions first' },
      {
        type: 'p',
        text: 'A reducer takes the current state and an action and returns the next state. The useful discipline is to write actions as events that happened — “item added”, “save failed” — rather than setters like “set items”. Each action is a member of a union type with a literal type field, so TypeScript narrows the payload inside each case.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `type LineItem = { id: string; sku: string; qty: number }

export type State = {
  items: LineItem[]
  status: 'idle' | 'saving' | 'error'
  error: string | null
}

type Action =
  | { type: 'added'; item: LineItem }
  | { type: 'qtyChanged'; id: string; qty: number }
  | { type: 'removed'; id: string }
  | { type: 'saveStarted' }
  | { type: 'saveFailed'; error: string }
  | { type: 'saveSucceeded' }

function assertNever(x: never): never {
  throw new Error('Unhandled action: ' + JSON.stringify(x))
}

export function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case 'added':
      return { ...state, items: [...state.items, action.item] }
    case 'qtyChanged':
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.id ? { ...i, qty: Math.max(1, action.qty) } : i,
        ),
      }
    case 'removed':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) }
    case 'saveStarted':
      return { ...state, status: 'saving', error: null }
    case 'saveFailed':
      return { ...state, status: 'error', error: action.error }
    case 'saveSucceeded':
      return { ...state, status: 'idle' }
    default:
      return assertNever(action)
  }
}`,
      },
      {
        type: 'p',
        text: 'The default branch is the important part. Because action has been narrowed to never by the time every case is handled, adding a new action type without handling it becomes a compile error at assertNever. The reducer is also a plain function with no React imports, so it can be unit-tested with ordinary inputs and outputs.',
      },
      { type: 'h2', id: 'using-it', text: 'Using the reducer in a component' },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useReducer } from 'react'
import { cartReducer, type State } from './cartReducer'

const initialState: State = { items: [], status: 'idle', error: null }

export function OrderEditor({ orderId }: { orderId: string }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  async function save() {
    dispatch({ type: 'saveStarted' })
    try {
      const res = await fetch('/api/orders/' + orderId, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.items),
      })
      if (!res.ok) throw new Error('HTTP ' + res.status)
      dispatch({ type: 'saveSucceeded' })
    } catch (err) {
      dispatch({ type: 'saveFailed', error: err instanceof Error ? err.message : 'Save failed' })
    }
  }

  return (
    <section>
      {state.items.map((item) => (
        <div key={item.id}>
          {item.sku}
          <input
            type="number"
            min={1}
            value={item.qty}
            onChange={(e) => dispatch({ type: 'qtyChanged', id: item.id, qty: e.target.valueAsNumber })}
          />
          <button type="button" onClick={() => dispatch({ type: 'removed', id: item.id })}>Remove</button>
        </div>
      ))}
      <button type="button" onClick={save} disabled={state.status === 'saving'}>Save</button>
      {state.error && <p role="alert">{state.error}</p>}
    </section>
  )
}`,
      },
      {
        type: 'p',
        text: 'With React 19’s type definitions, useReducer infers both the state and the action type from the reducer’s signature, so explicit generics are rarely needed. Typing the reducer function is enough. Dispatching an action with a misspelled type or a missing payload field is rejected by the compiler.',
      },
      { type: 'h2', id: 'lazy-init', text: 'Lazy initialisation and resetting' },
      {
        type: 'p',
        text: 'useReducer accepts an optional third argument: an init function that receives the second argument and returns the initial state. React calls it only on the first render, which is the place for work like parsing a saved draft from localStorage. Writing useReducer(reducer, createInitialState(draft)) instead would run that function on every render and throw the result away.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `function init(orderId: string): State {
  const saved = typeof window !== 'undefined' ? localStorage.getItem('draft:' + orderId) : null
  return saved
    ? { items: JSON.parse(saved) as LineItem[], status: 'idle', error: null }
    : { items: [], status: 'idle', error: null }
}

const [state, dispatch] = useReducer(cartReducer, orderId, init)`,
      },
      {
        type: 'p',
        text: 'To reset everything, either add a reset action that returns the initial state, or give the component a key that changes; a new key remounts it with fresh state, which is often simpler when switching between records.',
      },
      { type: 'h2', id: 'usereducer-vs-usestate', text: 'useReducer vs useState: how to choose' },
      {
        type: 'ul',
        items: [
          'Pick useState for independent values: a toggle, an input, a selected tab.',
          'Pick useReducer when several fields change together, such as status, error and data during a request, so they can’t drift into impossible combinations.',
          'Pick useReducer when many handlers update the same state; the reducer becomes the single list of allowed transitions.',
          'Pick useReducer when you want to test the logic without rendering anything.',
        ],
      },
      {
        type: 'p',
        text: 'A reducer is not a global store. Each component that calls useReducer gets its own state. To share it with a subtree, put state and dispatch in context, ideally in two separate contexts: dispatch has a stable identity for the component’s lifetime, so components that only send actions never re-render when the state changes. Once many unrelated screens need the same state, a dedicated store such as Zustand or Redux Toolkit is usually a better fit than a growing context.',
      },
      { type: 'h2', id: 'pitfalls', text: 'Common pitfalls' },
      {
        type: 'p',
        text: 'Reducers must be pure. No fetch calls, no Date.now() for IDs, no mutation of the existing state — React may call a reducer twice in development to catch exactly this. Side effects belong in the event handler that dispatches, as in the save function above. Also remember that dispatch does not update state immediately: reading state right after dispatching in the same handler returns the old value.',
      },
      {
        type: 'note',
        text: 'Takeaway: describe actions as events in a discriminated union, keep the reducer pure and exhaustive with a never check, put side effects in handlers, and reach for useReducer when state fields move together or many handlers touch the same data.',
      },
    ],
  },

  // ───────────────────────── Custom hooks ─────────────────────────
  {
    slug: 'react-custom-hooks-patterns',
    title: 'React custom hooks: patterns for reusable logic, with useLocalStorage, useMediaQuery and useFetch',
    seoTitle: 'React Custom Hooks: Patterns, Rules and Testing',
    description:
      'React custom hooks done well: useLocalStorage and useMediaQuery with useSyncExternalStore, a fetch hook with abort, hook rules and renderHook tests.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Testing'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A custom hook is just a function whose name starts with use and that calls other hooks. That simple definition hides most of the design work: what the hook returns, how it behaves during server rendering, how it cleans up, and whether it can be tested on its own. This article walks through three hooks that show up in almost every React codebase and the patterns behind them.',
      },
      { type: 'h2', id: 'what-a-hook-shares', text: 'What a custom hook shares, and what it doesn’t' },
      {
        type: 'p',
        text: 'A custom hook shares logic, not state. Two components calling useMediaQuery each get their own subscription and their own value. If you need the same state in several places, that state has to live somewhere shared — a context, a store, or an external source like localStorage that the hook subscribes to. The rules of hooks apply inside custom hooks exactly as in components: call hooks at the top level, never conditionally or in loops, and only from components or other hooks. The use prefix is what lets the linter enforce that.',
      },
      { type: 'h2', id: 'use-media-query', text: 'useMediaQuery with useSyncExternalStore' },
      {
        type: 'p',
        text: 'Anything that reads from a browser API which can change outside React — media queries, online status, storage — is an external store. useSyncExternalStore is the hook built for this. It takes a subscribe function, a getSnapshot function for the client, and a getServerSnapshot for server rendering and hydration. It avoids the flash and tearing issues of the older useState-plus-useEffect pattern.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { useCallback, useSyncExternalStore } from 'react'

export function useMediaQuery(query: string, serverFallback = false): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverFallback,
  )
}

// const isDesktop = useMediaQuery('(min-width: 1024px)')`,
      },
      {
        type: 'p',
        text: 'Two details matter. The subscribe function is wrapped in useCallback so React doesn’t resubscribe on every render. And getSnapshot returns a boolean, a primitive, so React can compare snapshots cheaply. If getSnapshot returned a new object each time, React would treat every call as a change and re-render in a loop.',
      },
      { type: 'h2', id: 'use-local-storage', text: 'useLocalStorage that stays in sync' },
      {
        type: 'p',
        text: 'The browser fires a storage event only in other tabs, not the one that wrote the value. So a local storage hook needs its own notification for same-tab writes, plus the storage event for cross-tab ones. Keeping the raw string as the snapshot keeps comparisons cheap and stable.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { useCallback, useSyncExternalStore } from 'react'

const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('storage', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('storage', onChange)
  }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const raw = useSyncExternalStore(
    subscribe,
    () => window.localStorage.getItem(key),
    () => null,
  )

  let value = initialValue
  if (raw !== null) {
    try {
      value = JSON.parse(raw) as T
    } catch {
      // corrupted or non-JSON value: fall back to the initial value
    }
  }

  const setValue = useCallback(
    (next: T) => {
      window.localStorage.setItem(key, JSON.stringify(next))
      listeners.forEach((notify) => notify())
    },
    [key],
  )

  return [value, setValue] as const
}`,
      },
      {
        type: 'p',
        text: 'Returning a tuple with as const gives callers a typed [value, setter] pair they can name freely, like useState. Returning an object is better once a hook exposes more than two things, because callers can pick fields by name. Note that the server snapshot is null, so the first client render uses initialValue during hydration and then switches to the stored value. That is correct, but it can show a brief change for UI that depends on it.',
      },
      { type: 'h2', id: 'use-fetch', text: 'A fetch hook: cleanup and race conditions' },
      {
        type: 'p',
        text: 'A minimal fetch hook is a good exercise in effect hygiene. It needs an AbortController so a stale request can’t overwrite a newer one, a status field instead of separate loading and error booleans, and dependencies that are primitives — a URL string, not an options object recreated every render. In production code, a data library like TanStack Query, or fetching in Server Components in the Next.js App Router, handles caching, deduplication and retries that a hand-rolled hook won’t. The hand-rolled version is still worth understanding, because the same cleanup rules apply to any subscription a hook owns.',
      },
      { type: 'h2', id: 'testing-hooks', text: 'Testing custom hooks with renderHook' },
      {
        type: 'p',
        text: 'React Testing Library’s renderHook mounts a hook inside a tiny test component and exposes its latest return value as result.current. Wrap state updates in act so React flushes them before you assert.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { act, renderHook } from '@testing-library/react'
import { beforeEach, expect, test } from 'vitest'
import { useLocalStorage } from './useLocalStorage'

beforeEach(() => localStorage.clear())

test('returns the initial value, then persists updates', () => {
  const { result } = renderHook(() => useLocalStorage('theme', 'light'))
  expect(result.current[0]).toBe('light')

  act(() => result.current[1]('dark'))

  expect(result.current[0]).toBe('dark')
  expect(localStorage.getItem('theme')).toBe('"dark"')
})`,
      },
      {
        type: 'p',
        text: 'For hooks that read context, pass a wrapper option with the provider. For hooks that use matchMedia, note that jsdom does not implement it, so stub window.matchMedia in the test setup.',
      },
      {
        type: 'ul',
        items: [
          'Name it useSomething, and call hooks only at the top level.',
          'Use useSyncExternalStore for browser APIs that change outside React, with a primitive or cached snapshot.',
          'Keep dependencies primitive and clean up every subscription, listener and request.',
          'Return a tuple for two values, an object for more.',
          'Test hooks directly with renderHook and act.',
        ],
      },
    ],
  },

  // ───────────────────────── Accessible portal modal ─────────────────────────
  {
    slug: 'react-portal-accessible-modal',
    title: 'Build an accessible modal in React with createPortal: focus trap, Escape, scroll lock and ARIA',
    seoTitle: 'React Portal Modal: Accessible Dialog with createPortal',
    description:
      'React portal modal, done accessibly: createPortal with a focus trap, Escape to close, scroll lock, ARIA and focus return, and when native dialog is better.',
    published: D,
    updated: D,
    tags: ['React', 'Accessibility', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A modal looks like a div with a backdrop. For keyboard and screen reader users it is a contract: focus moves into the dialog, stays there while it is open, Escape closes it, and focus returns to whatever opened it. Most broken modals get the visuals right and skip that contract. This article builds one with createPortal that keeps it, then looks at when the native dialog element is the better choice.',
      },
      { type: 'h2', id: 'why-a-portal', text: 'Why render a modal in a portal' },
      {
        type: 'p',
        text: 'createPortal from react-dom renders children into a different DOM node while keeping them in the same place in the React tree. The modal’s markup ends up at the end of document.body, which escapes ancestors with overflow: hidden, transforms or low z-index stacking contexts that would clip it. Context, state and event bubbling still follow the React tree, so a click inside the portal bubbles to React handlers on the component that rendered it, not to its DOM parent.',
      },
      { type: 'h2', id: 'the-contract', text: 'The accessibility contract' },
      {
        type: 'ul',
        items: [
          'The container has role="dialog" and aria-modal="true", and is labelled by its heading through aria-labelledby.',
          'On open, focus moves to the first focusable element, or the dialog itself.',
          'Tab and Shift+Tab cycle within the dialog instead of escaping to the page behind it.',
          'Escape closes the dialog.',
          'The page behind does not scroll.',
          'On close, focus returns to the element that opened it.',
        ],
      },
      { type: 'h2', id: 'the-component', text: 'The component' },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useEffect, useEffectEvent, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export function Modal({ open, onClose, title, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  // Always calls the latest onClose without re-running the effect
  const requestClose = useEffectEvent(() => onClose())

  useEffect(() => {
    if (!open) return
    const panel = panelRef.current
    if (!panel) return

    const opener = document.activeElement as HTMLElement | null
    const firstFocusable = panel.querySelector<HTMLElement>(FOCUSABLE)
    ;(firstFocusable ?? panel).focus()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        requestClose()
        return
      }
      if (e.key !== 'Tab' || !panel) return
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
      if (items.length === 0) {
        e.preventDefault()
        return
      }
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      opener?.focus()
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div ref={panelRef} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} className="modal-panel">
        <h2 id={titleId}>{title}</h2>
        {children}
        <button type="button" onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body,
  )
}`,
      },
      { type: 'h2', id: 'how-it-works', text: 'How the pieces work' },
      {
        type: 'p',
        text: 'The effect runs only when open changes. It records document.activeElement before moving focus, so the cleanup can restore focus to the opener. useEffectEvent, stable since React 19.2, lets the Escape handler call the latest onClose without listing it as a dependency; with onClose in the dependency array, a parent that passes an inline function would re-run the effect on every render and yank focus back to the first field. On older React versions, a ref that stores the latest onClose does the same job.',
      },
      {
        type: 'p',
        text: 'The focus trap queries focusable elements on each Tab press rather than once on open, so content that appears later — a validation message with a link, a newly enabled button — is included. The backdrop closes on mousedown only when the target is the backdrop itself, which avoids closing the dialog when a user starts selecting text inside it and releases the mouse outside. Scroll lock saves and restores the previous overflow value instead of assuming it was empty.',
      },
      {
        type: 'p',
        text: 'One server-rendering detail: the component reads document.body during render, which is safe here because it returns null when closed and a closed modal is the normal initial state. If a modal can be open on first render, delay the portal until after mount. For stronger isolation, add the inert attribute to the main app container while the modal is open; React 19 accepts it as a boolean prop, and it removes the background from both the tab order and the accessibility tree.',
      },
      { type: 'h2', id: 'native-dialog', text: 'The native dialog element' },
      {
        type: 'p',
        text: 'Modern browsers ship most of this behaviour natively. Calling showModal() on a dialog element renders it in the top layer above everything else, makes the rest of the page inert, closes on Escape by firing a cancel event and then close, and provides a ::backdrop pseudo-element for styling. It doesn’t lock page scroll by default, and focus return behaviour is worth checking in the browsers you support.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useEffect, useId, useRef, type ReactNode } from 'react'

export function NativeModal({ open, onClose, title, children }: {
  open: boolean
  onClose: () => void
  title: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} aria-labelledby={titleId} onClose={onClose}>
      <h2 id={titleId}>{title}</h2>
      {children}
      <button type="button" onClick={onClose}>Close</button>
    </dialog>
  )
}

/* CSS: lock scroll while any modal dialog is open */
/* body:has(dialog[open]) { overflow: hidden; } */`,
      },
      {
        type: 'p',
        text: 'The onClose handler keeps React state in sync when the user presses Escape, so open never disagrees with what is on screen. For new work, the native dialog is a strong default; the portal version is still useful when you need custom animation sequencing, nested layered UI, or full control over behaviour across browsers.',
      },
      {
        type: 'note',
        text: 'Takeaway: a modal is defined by its keyboard and screen reader behaviour — label it, move focus in, trap Tab, close on Escape, lock scroll, return focus. Use showModal() on a native dialog when you can, and a createPortal implementation like the one above when you need more control.',
      },
    ],
  },

  // ───────────────────────── Suspense streaming in Next.js ─────────────────────────
  {
    slug: 'react-suspense-streaming-nextjs',
    title: 'React Suspense and streaming in the Next.js App Router: loading.tsx, boundaries and use()',
    seoTitle: 'React Suspense Streaming in Next.js App Router',
    description:
      'React Suspense streaming in the Next.js App Router: loading.tsx vs Suspense, sibling and nested boundaries, passing promises to use(), and status codes.',
    published: D,
    updated: D,
    tags: ['React', 'Next.js', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Without streaming, a server-rendered page is only as fast as its slowest query. One slow widget holds back the header, the navigation and everything else. Streaming in the Next.js App Router lets the server send the parts of the page that are ready immediately and fill in the rest as data resolves. React Suspense is the mechanism, and where you place the boundaries determines what users see first.',
      },
      { type: 'h2', id: 'how-streaming-works', text: 'How streaming works' },
      {
        type: 'p',
        text: 'A Suspense boundary wraps part of the tree and declares a fallback. When a component inside suspends — an async Server Component awaiting data, or a component reading a pending promise with use() — React renders the fallback in its place and keeps going with the rest of the page. The server sends that HTML right away. When the data arrives, it streams the finished content in the same response, along with a small inline script that swaps it into position. No extra request is made, and the content is still server-rendered HTML.',
      },
      { type: 'h2', id: 'loading-tsx', text: 'Page-level streaming with loading.tsx' },
      {
        type: 'p',
        text: 'The simplest boundary is a loading.tsx file. Next.js wraps the segment’s page.tsx and everything below it in a Suspense boundary with that file as the fallback. The layout in the same folder is not wrapped, so shared UI such as navigation stays visible and interactive. loading.tsx is also prefetched for navigation, so clicking a link shows the skeleton immediately.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/orders/loading.tsx
export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <div className="skeleton h-8 w-48" />
      <div className="skeleton mt-4 h-96 w-full" />
    </div>
  )
}`,
      },
      {
        type: 'p',
        text: 'The trade-off is granularity. With only loading.tsx, the whole page waits behind one skeleton until every awaited request inside it has finished. It works best for pages where nothing meaningful can render without the data.',
      },
      { type: 'h2', id: 'granular-boundaries', text: 'Granular boundaries with Suspense' },
      {
        type: 'p',
        text: 'For most pages, wrap individual slow sections in their own Suspense boundaries. Sibling boundaries stream independently: each async component starts fetching in parallel and appears as soon as its own data is ready, in whatever order that happens.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/dashboard/page.tsx
import { Suspense } from 'react'
import { RevenueChart } from './revenue-chart'
import { RecentOrders } from './recent-orders'
import { ChartSkeleton, TableSkeleton } from './skeletons'

export default function DashboardPage() {
  return (
    <main>
      <h1>Dashboard</h1>
      <Suspense fallback={<ChartSkeleton />}>
        <RevenueChart />
      </Suspense>
      <Suspense fallback={<TableSkeleton rows={10} />}>
        <RecentOrders />
      </Suspense>
    </main>
  )
}

// app/dashboard/recent-orders.tsx
export async function RecentOrders() {
  const orders = await getRecentOrders() // your data access function
  return (
    <table>
      <tbody>
        {orders.map((o) => (
          <tr key={o.id}>
            <td>{o.number}</td>
            <td>{o.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}`,
      },
      {
        type: 'p',
        text: 'The page itself doesn’t await anything, so the heading and both skeletons go out in the first chunk. The rule that follows: push data access down into the component that needs it, and avoid awaiting at the top of a page or layout unless everything below depends on the result. An await high in the tree blocks every boundary underneath it. Nested boundaries add progressive detail — an outer boundary for a panel, an inner one for its slowest part. Size skeletons to match the final content so the swap doesn’t cause layout shift.',
      },
      { type: 'h2', id: 'promises-and-use', text: 'Streaming data to Client Components with use()' },
      {
        type: 'p',
        text: 'A Server Component can start a request without awaiting it and pass the promise to a Client Component. The client component reads it with React’s use() API, and the nearest Suspense boundary shows the fallback until it resolves. This keeps interactive components on the client while the data fetching starts on the server.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/products/[id]/page.tsx  (Server Component)
import { Suspense } from 'react'
import { Reviews } from './reviews'

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const reviewsPromise = getReviews(id) // not awaited
  return (
    <Suspense fallback={<p>Loading reviews…</p>}>
      <Reviews reviewsPromise={reviewsPromise} />
    </Suspense>
  )
}

// app/products/[id]/reviews.tsx
'use client'
import { use, useState } from 'react'

type Review = { id: string; rating: number; body: string }

export function Reviews({ reviewsPromise }: { reviewsPromise: Promise<Review[]> }) {
  const reviews = use(reviewsPromise)
  const [minRating, setMinRating] = useState(1)
  const visible = reviews.filter((r) => r.rating >= minRating)
  return (
    <section>
      <label>
        Minimum rating
        <input type="number" min={1} max={5} value={minRating} onChange={(e) => setMinRating(e.target.valueAsNumber)} />
      </label>
      <ul>{visible.map((r) => <li key={r.id}>{r.body}</li>)}</ul>
    </section>
  )
}`,
      },
      {
        type: 'p',
        text: 'The resolved value must be serializable, since it crosses from server to client. Don’t create promises inside a Client Component’s render and pass them to use(): a new promise on every render never settles from React’s point of view. Create them in a Server Component, or cache them.',
      },
      { type: 'h2', id: 'errors-and-status', text: 'Errors, status codes and Cache Components' },
      {
        type: 'p',
        text: 'Once the first chunk is sent, the HTTP status and headers are fixed. A notFound() call inside a boundary that has already streamed can’t change the response to 404; Next.js instead injects a noindex robots meta tag. Run existence checks before the first Suspense boundary when the status code matters. Errors thrown inside a streamed section are caught by the nearest error.tsx boundary, which replaces only that section. With Cache Components enabled in Next.js 16, uncached or request-time data access must sit inside a Suspense boundary, or the build reports a blocking route error; the static shell is prerendered and the dynamic parts stream in.',
      },
      {
        type: 'ul',
        items: [
          'Use loading.tsx for an instant, prefetched skeleton when the whole page depends on its data.',
          'Wrap independent slow sections in their own Suspense boundaries so they stream in parallel.',
          'Push awaits down to the components that need the data; don’t block a whole layout.',
          'Pass server-created promises to Client Components and read them with use().',
          'Do status-code checks like notFound() before streaming starts.',
        ],
      },
    ],
  },

  // ───────────────────────── Vitest + RTL setup ─────────────────────────
  {
    slug: 'react-testing-library-vitest-setup',
    title: 'React Testing Library with Vitest: setup, user-event and testing async UI',
    seoTitle: 'React Testing Library with Vitest: Setup and Async UI',
    description:
      'React Testing Library with Vitest setup for TypeScript: jsdom, jest-dom matchers, user-event, findBy queries, mocked fetch and async loading states.',
    published: D,
    updated: D,
    tags: ['React', 'Testing', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Vitest and React Testing Library are a common pairing for testing React components. Vitest runs on Vite’s transform pipeline, understands TypeScript and JSX without extra config, and has a Jest-compatible API. React Testing Library pushes tests toward what users see and do instead of component internals. This guide covers a working setup, how to simulate real interactions, and how to test UI that loads data.',
      },
      { type: 'h2', id: 'install', text: 'Install the packages' },
      {
        type: 'code',
        lang: 'bash',
        code: `npm install -D vitest @vitejs/plugin-react jsdom \\
  @testing-library/react @testing-library/dom \\
  @testing-library/user-event @testing-library/jest-dom`,
      },
      {
        type: 'p',
        text: '@testing-library/dom is a peer dependency of recent versions of @testing-library/react, so it has to be installed explicitly. jsdom provides a browser-like DOM in Node. user-event simulates full interactions, and jest-dom adds matchers such as toBeInTheDocument and toHaveTextContent. If the project uses tsconfig path aliases like @/components, add vite-tsconfig-paths and include its plugin in the config as well.',
      },
      { type: 'h2', id: 'configure', text: 'Configure Vitest' },
      {
        type: 'code',
        lang: 'ts',
        code: `// vitest.config.mts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
})

// vitest.setup.ts
import '@testing-library/jest-dom/vitest'`,
      },
      {
        type: 'p',
        text: 'globals: true does two things. It exposes describe, test and expect without imports, and, more importantly, it makes a global afterEach available, which React Testing Library uses to unmount rendered components between tests automatically. Without globals, call cleanup() in an afterEach in the setup file yourself, or tests will leak DOM into each other. For TypeScript to know about the globals, add "vitest/globals" to compilerOptions.types. Then add a "test": "vitest" script; it runs in watch mode locally and once in CI.',
      },
      { type: 'h2', id: 'component-under-test', text: 'A component worth testing' },
      {
        type: 'p',
        text: 'A search form is a good example because it has every state worth covering: idle, loading, success and failure. It uses a discriminated union for state, so impossible combinations like “loading with results” can’t occur, and every state renders something a test can find by role or text.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useState, type FormEvent } from 'react'

type Customer = { id: string; name: string }
type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'done'; results: Customer[] }

export function CustomerSearch() {
  const [query, setQuery] = useState('')
  const [state, setState] = useState<State>({ status: 'idle' })

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState({ status: 'loading' })
    try {
      const res = await fetch(\`/api/customers?q=\${encodeURIComponent(query)}\`)
      if (!res.ok) throw new Error(String(res.status))
      setState({ status: 'done', results: (await res.json()) as Customer[] })
    } catch {
      setState({ status: 'error' })
    }
  }

  return (
    <form role="search" onSubmit={onSubmit}>
      <label>
        Search customers
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <button type="submit">Search</button>
      {state.status === 'loading' && <p>Loading…</p>}
      {state.status === 'error' && <p role="alert">Something went wrong</p>}
      {state.status === 'done' && (
        <ul>
          {state.results.map((c) => (
            <li key={c.id}>{c.name}</li>
          ))}
        </ul>
      )}
    </form>
  )
}`,
      },
      { type: 'h2', id: 'user-event-and-async', text: 'user-event, findBy and async states' },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import { CustomerSearch } from './CustomerSearch'

afterEach(() => {
  vi.unstubAllGlobals()
})

test('shows results after searching', async () => {
  const fetchMock = vi.fn(async () => ({
    ok: true,
    json: async () => [{ id: '1', name: 'Acme Corp' }],
  }))
  vi.stubGlobal('fetch', fetchMock)
  const user = userEvent.setup()
  render(<CustomerSearch />)

  await user.type(screen.getByRole('searchbox', { name: /search customers/i }), 'acme')
  await user.click(screen.getByRole('button', { name: /^search$/i }))

  expect(await screen.findByRole('listitem')).toHaveTextContent('Acme Corp')
  expect(fetchMock).toHaveBeenCalledWith('/api/customers?q=acme')
})

test('shows a loading state, then an error', async () => {
  let fail!: (reason: unknown) => void
  vi.stubGlobal('fetch', vi.fn(() => new Promise((_, reject) => { fail = reject })))
  const user = userEvent.setup()
  render(<CustomerSearch />)

  await user.type(screen.getByRole('searchbox', { name: /search customers/i }), 'x')
  await user.click(screen.getByRole('button', { name: /^search$/i }))
  expect(screen.getByText(/loading/i)).toBeInTheDocument()

  fail(new Error('network'))
  expect(await screen.findByRole('alert')).toHaveTextContent(/went wrong/i)
})`,
      },
      {
        type: 'p',
        text: 'Create the user with userEvent.setup() before rendering and await every interaction. user-event dispatches the full sequence a browser would — pointer events, focus, keydown, input, keyup — so it catches bugs that a single synthetic change event misses. fireEvent is still there for events user-event doesn’t model.',
      },
      {
        type: 'p',
        text: 'For async UI, use findBy queries. They retry until the element appears or a timeout passes (one second by default), and they wrap the wait in act, so state updates flush without warnings. Use waitFor for assertions that aren’t about an element appearing, and queryBy with not.toBeInTheDocument to assert absence. The second test controls the promise by hand, which makes the loading state deterministic instead of depending on how fast a mock resolves.',
      },
      { type: 'h2', id: 'fake-timers', text: 'Fake timers and debounced inputs' },
      {
        type: 'p',
        text: 'Debounced search boxes and auto-dismissing toasts depend on timers, and real timers make tests slow and flaky. Call vi.useFakeTimers() and tell user-event how to advance them with userEvent.setup({ advanceTimers: vi.advanceTimersByTime }); otherwise user-event’s own internal delays wait on timers that never fire and the test hangs. Then type, advance the clock past the debounce with vi.advanceTimersByTime, and assert. Restore real timers with vi.useRealTimers() in afterEach so later tests aren’t affected. Keep fake timers to the tests that need them; for ordinary async UI, findBy queries with real timers are simpler and closer to how the browser behaves.',
      },
      { type: 'h2', id: 'practical-notes', text: 'Practical notes' },
      {
        type: 'p',
        text: 'Prefer getByRole with an accessible name over test IDs; if a query is hard to write, the markup often has an accessibility problem. For larger suites, Mock Service Worker intercepts requests at the network level, which keeps tests independent of how a component calls fetch. Remember the environment limits: jsdom has no layout, so anything measuring sizes or using IntersectionObserver or matchMedia needs a stub. Async Server Components aren’t supported by React Testing Library’s render; cover those with end-to-end tests in a real browser using a tool like Playwright.',
      },
      {
        type: 'ul',
        items: [
          'Install @testing-library/dom alongside @testing-library/react.',
          'Set environment: \'jsdom\' and load jest-dom matchers in a setup file.',
          'Enable globals, or call cleanup() yourself after each test.',
          'Use userEvent.setup() and await every interaction.',
          'Use findBy and waitFor for async UI; control promises to test loading states.',
        ],
      },
    ],
  },

  // ───────────────────────── React 19 new features ─────────────────────────
  {
    slug: 'react-19-new-features',
    title: 'React 19 new features: Actions, useActionState, useOptimistic, use() and what changed from React 18',
    seoTitle: 'React 19 New Features: Actions, use() and What Changed',
    description:
      'React 19 new features explained with code: Actions, useActionState, useOptimistic, use(), ref as a prop, document metadata, and what changed from React 18.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'Next.js'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'React 19 is less about a new rendering model and more about removing boilerplate that every app wrote by hand: pending flags around async submissions, optimistic updates, forwardRef wrappers, and head management. This article walks through the features that change day-to-day code, with examples, and lists what was removed or changed coming from React 18.',
      },
      { type: 'h2', id: 'actions', text: 'Actions: async functions in transitions' },
      {
        type: 'p',
        text: 'In React 19, the function passed to startTransition can be async. React calls these Actions. While the action runs, the transition is pending, so useTransition’s isPending flag covers the whole request without manual loading state. Errors thrown in an Action propagate to the nearest error boundary. Forms build on this: a form element’s action prop accepts a function, which React calls with the FormData on submit, inside a transition. After a successful action, React resets uncontrolled form fields automatically.',
      },
      { type: 'h2', id: 'use-action-state', text: 'useActionState and useFormStatus' },
      {
        type: 'p',
        text: 'useActionState wraps an Action and tracks its result. It takes the action and an initial state and returns the current state, a wrapped action to pass to a form, and an isPending flag. The action receives the previous state as its first argument and the form data as its second. useFormStatus, exported from react-dom, lets a component inside a form read whether that form is submitting — useful for a shared submit button.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useActionState } from 'react'
import { useFormStatus } from 'react-dom'

type State = { error: string | null; savedAt: string | null }

async function saveProfile(prev: State, formData: FormData): Promise<State> {
  const name = String(formData.get('name') ?? '').trim()
  if (!name) return { ...prev, error: 'Name is required' }
  const res = await fetch('/api/profile', { method: 'POST', body: formData })
  if (!res.ok) return { ...prev, error: 'Could not save, try again' }
  return { error: null, savedAt: new Date().toLocaleTimeString() }
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return <button type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
}

export function ProfileForm() {
  const [state, formAction] = useActionState(saveProfile, { error: null, savedAt: null })
  return (
    <form action={formAction}>
      <label>
        Name <input name="name" aria-invalid={state.error ? true : undefined} />
      </label>
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
      {state.savedAt && <p>Saved at {state.savedAt}</p>}
    </form>
  )
}`,
      },
      {
        type: 'p',
        text: 'In Next.js, the action can be a Server Function marked with "use server" instead of a client-side fetch; the form then works before JavaScript loads. useActionState replaces the canary-era useFormState from react-dom.',
      },
      { type: 'h2', id: 'use-optimistic', text: 'useOptimistic' },
      {
        type: 'p',
        text: 'useOptimistic shows a temporary value while an Action is in flight. It takes the real state and an optional update function, and returns the optimistic state plus a setter. The setter must be called inside an Action or transition. When the Action finishes, React drops the optimistic value and renders the real state again — if the request failed and the real state never changed, the UI reverts on its own.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `const [optimisticTodos, addOptimisticTodo] = useOptimistic(
  todos,
  (current: Todo[], pending: Todo) => [...current, pending],
)

async function addTodo(formData: FormData) {
  const todo = { id: crypto.randomUUID(), title: String(formData.get('title')), pending: true }
  addOptimisticTodo(todo)
  await createTodo(todo) // then update the real todos, e.g. via revalidation or setTodos
}

// <form action={addTodo}> ... render optimisticTodos ... </form>`,
      },
      { type: 'h2', id: 'use-api', text: 'The use() API' },
      {
        type: 'p',
        text: 'use() reads a resource during render. Given a promise, it suspends until the promise resolves and the nearest Suspense boundary shows its fallback; given a context, it works like useContext. Unlike hooks, use() can be called inside conditions and loops. The catch: the promise must be stable. A promise created in a Client Component’s render is new on every render, so create it in a Server Component, a cache, or a data library and pass it down.',
      },
      { type: 'h2', id: 'ref-and-metadata', text: 'ref as a prop and document metadata' },
      {
        type: 'code',
        lang: 'tsx',
        code: `import type { ComponentProps } from 'react'

// No forwardRef needed: ref is a regular prop on function components
export function TextInput({ ref, ...props }: ComponentProps<'input'>) {
  return <input ref={ref} className="input" {...props} />
}

// <title>, <meta> and <link> rendered anywhere are hoisted into <head>
export function ArticleHead({ title, summary }: { title: string; summary: string }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={summary} />
    </>
  )
}`,
      },
      {
        type: 'p',
        text: 'Function components now receive ref as a normal prop, and forwardRef is no longer needed for new code. Ref callbacks can return a cleanup function, which React calls on unmount. Context objects can be rendered directly as providers, so <ThemeContext value="dark"> replaces <ThemeContext.Provider>. Metadata tags rendered anywhere in the tree are hoisted into the document head. In Next.js, the Metadata API remains the better tool for route-level metadata.',
      },
      { type: 'h2', id: 'what-changed', text: 'What changed from React 18' },
      {
        type: 'ul',
        items: [
          'ReactDOM.render, ReactDOM.hydrate, unmountComponentAtNode and findDOMNode are removed; use createRoot and hydrateRoot.',
          'propTypes are ignored, and defaultProps no longer applies to function components; use default parameters.',
          'String refs and legacy context (contextTypes) are removed from class components.',
          'act is exported from react; react-dom/test-utils no longer provides it.',
          'Uncaught render errors are reported with window.reportError instead of being re-thrown, and createRoot accepts onCaughtError and onUncaughtError.',
          'In TypeScript, useRef requires an argument, and ref callbacks must not implicitly return a value.',
          'Later 19.x releases added more, including <Activity> and useEffectEvent in React 19.2.',
        ],
      },
      {
        type: 'note',
        text: 'Takeaway: Actions, useActionState and useOptimistic remove most hand-written pending and rollback state; use() reads promises and context during render; ref as a prop retires forwardRef. Before upgrading, search for the removed APIs and run the official codemods.',
      },
    ],
  },

  // ───────────────────────── Re-renders and the Profiler ─────────────────────────
  {
    slug: 'react-rerenders-profiler-guide',
    title: 'Why React components re-render, and how to find and fix them with the Profiler',
    seoTitle: 'React Re-renders: Find and Fix Them with the Profiler',
    description:
      'React re-renders explained: why components render, finding slow ones with the React DevTools Profiler, and fixes like colocation, memo and split context.',
    published: D,
    updated: D,
    tags: ['React', 'Performance'],
    relatedCase: 'crm-kanban-board',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Re-renders are how React works, not a bug. Most are cheap and invisible. They become a problem when a frequent update — a keystroke, a drag, a websocket message — re-renders a large part of the tree that didn’t need to change. Fixing that starts with knowing exactly why components render and measuring which ones are expensive, rather than adding memo everywhere and hoping.',
      },
      { type: 'h2', id: 'why-components-render', text: 'Why a component re-renders' },
      {
        type: 'p',
        text: 'There are three triggers. A component re-renders when its own state changes, when a context it reads changes, or when its parent re-renders. The third is the one that surprises people: by default, when a parent renders, every child it renders also renders, whether or not their props changed. Props changing is not itself a trigger; it’s the parent rendering that causes the child to render, and new props come along with it. memo is the opt-out — it makes a child skip rendering when all its props are equal to last time.',
      },
      {
        type: 'p',
        text: 'A render is also not the same as a DOM update. React calls the component, compares the result with the previous output, and touches the DOM only where something differs. The cost of an unnecessary render is the time spent running component functions and diffing, which matters for large subtrees and frequent updates.',
      },
      { type: 'h2', id: 'finding-them', text: 'Finding re-renders with the React DevTools Profiler' },
      {
        type: 'p',
        text: 'Open React DevTools, go to the Profiler tab, and in its settings enable “Record why each component rendered while profiling”. Start recording, perform the slow interaction once, and stop. Each bar at the top is a commit. The flamegraph shows which components rendered in that commit and how long each took; grey ones didn’t render. Hovering a component shows the reason: hooks changed, props changed, context changed, or the parent rendered. The ranked view sorts components by render time, which points straight at the expensive ones.',
      },
      {
        type: 'p',
        text: 'The Components tab setting “Highlight updates when components render” is a quick visual check: rendering components flash on screen. Profile production-like builds when timing matters, since development mode is significantly slower. For measurements in code, the <Profiler> component reports render durations for a subtree.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { Profiler, type ProfilerOnRenderCallback } from 'react'

const onRender: ProfilerOnRenderCallback = (id, phase, actualDuration, baseDuration) => {
  // actualDuration: time spent rendering this commit
  // baseDuration: estimated time to render the whole subtree without memoization
  console.log(id, phase, actualDuration.toFixed(1), baseDuration.toFixed(1))
}

<Profiler id="Board" onRender={onRender}>
  <Board />
</Profiler>`,
      },
      { type: 'h2', id: 'colocate-state', text: 'Fix 1: move state down, lift content up' },
      {
        type: 'p',
        text: 'The cheapest fix is structural. If a piece of state is only used by one part of the tree, move it into a component that owns just that part. Then only that component re-renders on change. The complementary trick: when a component with fast-changing state wraps slow content, pass the slow content in as children. Children created by the parent keep the same element identity, so React skips them when only the wrapper’s state changes.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useState, type ReactNode } from 'react'

// Before: every keystroke re-renders the whole page, including the board
function Page() {
  const [search, setSearch] = useState('')
  return (
    <>
      <input value={search} onChange={(e) => setSearch(e.target.value)} />
      <Board />
    </>
  )
}

// After: the input owns its state; Board no longer renders on keystrokes
function SearchInput() {
  const [search, setSearch] = useState('')
  return <input value={search} onChange={(e) => setSearch(e.target.value)} />
}

function Page() {
  return (
    <>
      <SearchInput />
      <Board />
    </>
  )
}

// Children pattern: ScrollTracker re-renders on scroll, its children don't
function ScrollTracker({ children }: { children: ReactNode }) {
  const [y, setY] = useState(0)
  return (
    <div onScroll={(e) => setY(e.currentTarget.scrollTop)}>
      <ProgressBar value={y} />
      {children}
    </div>
  )
}`,
      },
      { type: 'h2', id: 'memo-and-context', text: 'Fix 2 and 3: memo, and splitting context' },
      {
        type: 'p',
        text: 'When restructuring isn’t enough, wrap the expensive child in memo and make sure its props are actually stable — objects and callbacks created in the parent need useMemo or useCallback, or the comparison fails every time. In drag-and-drop interfaces such as a Kanban board, memoizing at the card level keeps a drag over one column from re-rendering every card on the board.',
      },
      {
        type: 'p',
        text: 'Context is the other common source. Every component that reads a context re-renders when its value changes, and memo does not block that. Two habits help. Memoize the provider value so it doesn’t change identity whenever the provider’s parent renders. And split contexts by how often they change: put rarely changing data and stable functions like dispatch in one context, fast-changing state in another, so components that only need the stable part don’t re-render on every update. For state that updates very often and is read in many places, a store with selector subscriptions, such as Zustand, lets each component subscribe to just the slice it reads.',
      },
      { type: 'h2', id: 'compiler-and-priorities', text: 'Where the React Compiler fits' },
      {
        type: 'p',
        text: 'The React Compiler, when enabled, memoizes components and values automatically, which removes many parent-triggered re-renders without hand-written memo calls. It doesn’t change the context rule or fix state that lives too high in the tree, so structure still matters. Whatever the approach, confirm the fix in the Profiler: the same interaction should show fewer components rendering, or less time per commit.',
      },
      {
        type: 'ul',
        items: [
          'Components re-render on their own state change, a context change, or a parent render.',
          'Record why each component rendered in the Profiler before changing code.',
          'Move state down and pass slow content as children first; it’s free.',
          'Use memo with stable props for expensive children that still re-render.',
          'Memoize provider values and split context by update frequency.',
        ],
      },
    ],
  },
]
