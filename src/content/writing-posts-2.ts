/**
 * Second batch of articles — clustered around topics already getting search
 * impressions (AG Grid first), plus practical React/Next.js tutorials.
 * Each targets a distinct search so articles support rather than compete.
 */
import type { Post } from './writing'

const D = '2026-12-08'

export const BATCH_2: Post[] = [
  // ───────────────────────── AG Grid: Infinite vs SSRM ─────────────────────────
  {
    slug: 'ag-grid-infinite-vs-server-side-row-model',
    title: 'AG Grid Infinite Row Model vs Server-Side Row Model: which should you use?',
    seoTitle: 'AG Grid Infinite vs Server-Side Row Model: Which to Use?',
    description:
      'AG Grid row models compared: Client-Side, Infinite and Server-Side (SSRM). What each does, when to use which for large datasets, with code examples.',
    published: D,
    updated: D,
    tags: ['AG Grid', 'React', 'Performance', 'Large datasets'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'AG Grid offers several row models, and picking the wrong one is the most common reason a large grid feels slow or becomes hard to extend. I use the Server-Side Row Model for 500K+ record grids at WizCommerce, but it is not always the right answer. Here is how the main options compare.',
      },
      { type: 'h2', id: 'client', text: 'Client-Side Row Model (the default)' },
      {
        type: 'p',
        text: 'The browser receives every row and AG Grid sorts, filters and groups them in memory. It is the simplest setup and works very well up to tens of thousands of rows. Beyond that, the download, memory use and initial render become the bottleneck.',
      },
      { type: 'h2', id: 'infinite', text: 'Infinite Row Model' },
      {
        type: 'p',
        text: 'The Infinite Row Model loads rows in blocks as the user scrolls, asking your datasource for a range of rows each time. Sort and filter state are passed to the datasource, so the server can apply them. It is available in AG Grid Community.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `const datasource: IDatasource = {
  getRows(params) {
    const { startRow, endRow, sortModel, filterModel } = params
    fetchRows({ startRow, endRow, sortModel, filterModel })
      .then(({ rows, total }) => params.successCallback(rows, total))
      .catch(() => params.failCallback())
  },
}

<AgGridReact rowModelType='infinite' datasource={datasource} cacheBlockSize={100} columnDefs={cols} />`,
      },
      {
        type: 'p',
        text: 'Infinite scrolling covers “a very long flat list, sorted and filtered on the server”. It does not support row grouping, pivoting or tree data.',
      },
      { type: 'h2', id: 'ssrm', text: 'Server-Side Row Model (SSRM)' },
      {
        type: 'p',
        text: 'SSRM also loads data lazily in blocks, but it is built for full data-grid features on the server: row grouping with lazy-loaded children, aggregation, pivoting, tree data and server-side transactions for live updates. It is part of AG Grid Enterprise.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `const datasource: IServerSideDatasource = {
  getRows(params) {
    // params.request has startRow, endRow, sortModel, filterModel, rowGroupCols, groupKeys…
    fetchRows(params.request)
      .then(({ rows, total }) => params.success({ rowData: rows, rowCount: total }))
      .catch(() => params.fail())
  },
}

<AgGridReact rowModelType='serverSide' serverSideDatasource={datasource} columnDefs={cols} />`,
      },
      { type: 'h2', id: 'compare', text: 'Side by side' },
      {
        type: 'ul',
        items: [
          'Data size — Client-Side: up to tens of thousands of rows. Infinite and SSRM: hundreds of thousands to millions.',
          'Licence — Client-Side and Infinite: Community. SSRM: Enterprise.',
          'Sorting and filtering — Client-Side: in the browser. Infinite and SSRM: on the server.',
          'Grouping, aggregation, pivot, tree data — Client-Side: yes, in memory. Infinite: no. SSRM: yes, on the server.',
          'Live updates — Client-Side: row transactions. SSRM: server-side transactions. Infinite: refresh the cache.',
        ],
      },
      { type: 'h2', id: 'choose', text: 'How to choose' },
      {
        type: 'ul',
        items: [
          'Fewer than ~50K rows and fast to load? Stay with the Client-Side Row Model — it has the most features for the least code.',
          'Huge flat list with server sort and filter, and no Enterprise licence? Use the Infinite Row Model.',
          'Huge dataset that needs grouping, aggregation or live updates? Use the Server-Side Row Model.',
        ],
      },
      {
        type: 'note',
        text: 'Whichever you pick, the server must own sorting and filtering for large data — and must index the columns users sort and filter by.',
      },
    ],
  },

  // ───────────────────────── AG Grid SSRM + FastAPI ─────────────────────────
  {
    slug: 'ag-grid-ssrm-fastapi-sorting-filtering',
    title: 'AG Grid SSRM with a FastAPI backend: server-side sorting, filtering and paging',
    seoTitle: 'AG Grid SSRM + FastAPI: Server-Side Sorting & Filtering',
    description:
      'Build a FastAPI endpoint for AG Grid’s Server-Side Row Model: parse sortModel and filterModel safely, page with startRow/endRow, and return rowCount.',
    published: D,
    updated: D,
    tags: ['AG Grid', 'FastAPI', 'Python', 'SQL', 'React'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'AG Grid’s Server-Side Row Model sends a JSON request describing exactly what the grid needs; your API turns it into a database query. Getting that translation right — and safe — is most of the work. This is a FastAPI version of the pattern I use for large enterprise grids.',
      },
      { type: 'h2', id: 'request', text: 'What the grid sends' },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "startRow": 100,
  "endRow": 200,
  "sortModel": [{ "colId": "price", "sort": "desc" }],
  "filterModel": {
    "name":  { "filterType": "text",   "type": "contains",    "filter": "chair" },
    "price": { "filterType": "number", "type": "inRange",     "filter": 50, "filterTo": 200 }
  },
  "rowGroupCols": [],
  "groupKeys": []
}`,
      },
      { type: 'h2', id: 'models', text: 'Typed request models' },
      {
        type: 'code',
        lang: 'python',
        code: `from typing import Any, Literal
from pydantic import BaseModel

class SortItem(BaseModel):
    colId: str
    sort: Literal["asc", "desc"]

class SSRMRequest(BaseModel):
    startRow: int = 0
    endRow: int = 100
    sortModel: list[SortItem] = []
    filterModel: dict[str, dict[str, Any]] = {}
    rowGroupCols: list[dict[str, Any]] = []
    groupKeys: list[str] = []`,
      },
      { type: 'h2', id: 'allowlist', text: 'An allow-list is not optional' },
      {
        type: 'p',
        text: 'colId and filter keys come from the client. Never put them into SQL directly. Map each grid column to a known database column, ignore anything else, and pass every value as a bound parameter.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `COLUMNS = {"name": "name", "sku": "sku", "price": "price", "updatedAt": "updated_at"}

TEXT_OPS = {
    "contains":   ("ILIKE", lambda v: f"%{v}%"),
    "startsWith": ("ILIKE", lambda v: f"{v}%"),
    "equals":     ("=",     lambda v: v),
}
NUMBER_OPS = {"equals": "=", "greaterThan": ">", "lessThan": "<"}

def build_where(filter_model: dict) -> tuple[str, dict]:
    clauses, params = [], {}
    for i, (col, f) in enumerate(filter_model.items()):
        db_col = COLUMNS.get(col)
        if not db_col:
            continue
        key = f"p{i}"
        if f.get("filterType") == "text" and f.get("type") in TEXT_OPS:
            op, fmt = TEXT_OPS[f["type"]]
            clauses.append(f"{db_col} {op} :{key}")
            params[key] = fmt(f["filter"])
        elif f.get("filterType") == "number":
            if f.get("type") == "inRange":
                clauses.append(f"{db_col} BETWEEN :{key}a AND :{key}b")
                params[f"{key}a"], params[f"{key}b"] = f["filter"], f["filterTo"]
            elif f.get("type") in NUMBER_OPS:
                clauses.append(f"{db_col} {NUMBER_OPS[f['type']]} :{key}")
                params[key] = f["filter"]
    return (" AND ".join(clauses) or "TRUE"), params`,
      },
      { type: 'h2', id: 'endpoint', text: 'The endpoint' },
      {
        type: 'code',
        lang: 'python',
        code: `@app.post("/api/grid/products")
async def products(req: SSRMRequest):
    where, params = build_where(req.filterModel)
    order = ", ".join(
        f"{COLUMNS[s.colId]} {s.sort.upper()}" for s in req.sortModel if s.colId in COLUMNS
    )
    order = f"{order}, id ASC" if order else "id ASC"      # stable tie-breaker
    limit = max(0, min(req.endRow - req.startRow, 500))     # cap page size

    rows = await db.fetch_all(
        f"SELECT id, name, sku, price, updated_at FROM products "
        f"WHERE {where} ORDER BY {order} LIMIT :limit OFFSET :offset",
        {**params, "limit": limit, "offset": req.startRow},
    )
    total = await db.fetch_val(f"SELECT count(*) FROM products WHERE {where}", params)
    return {"rows": [dict(r) for r in rows], "total": total}`,
      },
      {
        type: 'p',
        text: 'On the React side the datasource calls this endpoint with params.request and hands the result to params.success({ rowData: rows, rowCount: total }).',
      },
      { type: 'h2', id: 'pitfalls', text: 'Pitfalls worth avoiding' },
      {
        type: 'ul',
        items: [
          'No tie-breaker in ORDER BY: rows with equal values shuffle between blocks and appear twice.',
          'Counting on every block: the total only changes when filters change, so cache it per filter state.',
          'Huge OFFSETs: for very deep scrolling, keyset pagination on an indexed column is faster.',
          'Missing indexes: every sortable or filterable column needs one, or each block becomes a full scan.',
        ],
      },
    ],
  },

  // ───────────────────────── AG Grid server-side grouping ─────────────────────────
  {
    slug: 'ag-grid-ssrm-server-side-row-grouping',
    title: 'Server-side row grouping in AG Grid SSRM: rowGroupCols, groupKeys and aggregation',
    seoTitle: 'AG Grid Server-Side Row Grouping (SSRM) Explained',
    description:
      'How server-side row grouping works in AG Grid SSRM: reading rowGroupCols and groupKeys, returning group rows with counts and aggregates, then leaf rows.',
    published: D,
    updated: D,
    tags: ['AG Grid', 'SQL', 'React', 'Data grids'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Grouping is where the Server-Side Row Model earns its keep: a catalog of 500K products can be grouped by brand, then category, with each level loaded only when a user expands it. The trick is understanding the two fields that drive every request — rowGroupCols and groupKeys.',
      },
      { type: 'h2', id: 'fields', text: 'rowGroupCols and groupKeys' },
      {
        type: 'ul',
        items: [
          'rowGroupCols lists the columns the grid is grouped by, in order — for example brand, then category.',
          'groupKeys lists the values of the groups the user has opened on the way down — [] at the top level, ["Acme"] inside the Acme brand, ["Acme", "Chairs"] one level deeper.',
          'If groupKeys is shorter than rowGroupCols, the grid wants group rows for the next level. If they are the same length, it wants the leaf rows inside that group.',
        ],
      },
      { type: 'h2', id: 'server', text: 'Answering both kinds of request' },
      {
        type: 'code',
        lang: 'python',
        code: `def build_query(req):
    group_cols = [COLUMNS[c["field"]] for c in req.rowGroupCols]   # allow-listed
    keys = req.groupKeys
    where = ["TRUE"]
    params = {}
    for i, value in enumerate(keys):                 # filter to the opened path
        where.append(f"{group_cols[i]} = :g{i}")
        params[f"g{i}"] = value

    if len(keys) < len(group_cols):                  # next level: group rows
        col = group_cols[len(keys)]
        sql = (f"SELECT {col} AS key, count(*) AS child_count, sum(stock) AS stock "
               f"FROM products WHERE {' AND '.join(where)} GROUP BY {col} ORDER BY {col}")
    else:                                            # deepest level: leaf rows
        sql = (f"SELECT * FROM products WHERE {' AND '.join(where)} "
               f"ORDER BY id LIMIT :limit OFFSET :offset")
    return sql, params`,
      },
      {
        type: 'p',
        text: 'Group rows must carry the grouped column’s value under that column’s field name, so the grid can label them. Returning a child count lets the grid show “Chairs (1,240)” without loading the children.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `<AgGridReact
  rowModelType='serverSide'
  serverSideDatasource={datasource}
  columnDefs={[
    { field: 'brand', rowGroup: true, hide: true },
    { field: 'category', rowGroup: true, hide: true },
    { field: 'name' },
    { field: 'stock', aggFunc: 'sum' },
  ]}
  getChildCount={(data) => data?.child_count}
/>`,
      },
      { type: 'h2', id: 'aggregation', text: 'Aggregation' },
      {
        type: 'p',
        text: 'Columns with an aggFunc arrive in the request as valueCols. Compute those aggregates in the GROUP BY query (sum, avg, min, max) and return them on the group rows, so totals are correct for the whole dataset, not just loaded rows.',
      },
      { type: 'h2', id: 'tips', text: 'Tips' },
      {
        type: 'ul',
        items: [
          'Composite indexes that match the grouping order (brand, category) keep each level fast.',
          'Apply the user’s filters at every level, so group counts reflect what the user is actually looking at.',
          'Sort group rows by key or by an aggregate, and keep leaf-row ordering stable with a tie-breaker.',
        ],
      },
    ],
  },

  // ───────────────────────── AG Grid refresh & transactions ─────────────────────────
  {
    slug: 'refresh-ag-grid-server-side-data',
    title: 'Refreshing AG Grid server-side data: refreshServerSide, transactions and getRowId',
    seoTitle: 'Refresh AG Grid SSRM Data: refreshServerSide & Transactions',
    description:
      'Keep an AG Grid Server-Side Row Model in sync after edits and live updates: refreshServerSide, purge, server-side transactions and why getRowId matters.',
    published: D,
    updated: D,
    tags: ['AG Grid', 'React', 'Real-time', 'TypeScript'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Lazy-loaded grids have a cache, and caches go stale: an import finishes, a teammate edits a product, a price changes. AG Grid’s Server-Side Row Model gives you two tools for this — refreshing blocks from the server, and applying transactions to rows already loaded.',
      },
      { type: 'h2', id: 'getrowid', text: 'Start with getRowId' },
      {
        type: 'p',
        text: 'Give every row a stable id. With getRowId, the grid can match updated data to existing rows, keep selection and expanded groups across refreshes, and apply transactions. Without it, a refresh treats every row as new.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `<AgGridReact
  rowModelType='serverSide'
  serverSideDatasource={datasource}
  getRowId={(p) => String(p.data.id)}
/>`,
      },
      { type: 'h2', id: 'refresh', text: 'refreshServerSide: reload from the server' },
      {
        type: 'code',
        lang: 'ts',
        code: `// Reload the top level, keeping rows on screen until new data arrives
gridApi.refreshServerSide()

// Drop the cache entirely (e.g. after a bulk import) and show loading rows
gridApi.refreshServerSide({ purge: true })

// Refresh only one opened group, e.g. brand "Acme" → category "Chairs"
gridApi.refreshServerSide({ route: ['Acme', 'Chairs'] })`,
      },
      {
        type: 'p',
        text: 'A plain refresh is the gentle option: the user keeps their scroll position and sees data update in place. Purge is for when the data changed so much that showing old rows would mislead.',
      },
      { type: 'h2', id: 'transactions', text: 'Server-side transactions: patch loaded rows' },
      {
        type: 'p',
        text: 'When you already know what changed — a WebSocket message saying product 42’s stock is now 7 — refetching blocks is wasteful. Apply a transaction instead; the grid updates just those rows.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `socket.on('product:updated', (product) => {
  gridApi.applyServerSideTransactionAsync({ update: [product] })
})

socket.on('product:created', (product) => {
  // Adding rows affects ordering and counts; a refresh is often simpler
  gridApi.refreshServerSide()
})`,
      },
      {
        type: 'p',
        text: 'The async variant batches many updates arriving in quick succession, which matters for busy real-time feeds. For grouped grids, pass the route of the group the rows belong to.',
      },
      { type: 'h2', id: 'when', text: 'Which to use when' },
      {
        type: 'ul',
        items: [
          'One row changed and you have its new data: update transaction.',
          'Rows added or removed, or sort order may change: refreshServerSide.',
          'A bulk import or a change of data source: refreshServerSide({ purge: true }).',
          'Only one group is affected: refresh with that group’s route.',
        ],
      },
    ],
  },

  // ───────────────────────── dnd-kit Kanban ─────────────────────────
  {
    slug: 'dnd-kit-kanban-board-react-typescript',
    title: 'dnd-kit Kanban board tutorial: drag and drop between columns in React',
    seoTitle: 'dnd-kit Kanban Board Tutorial (React + TypeScript)',
    description:
      'Build a Kanban board with dnd-kit in React and TypeScript: sortable cards, dragging between columns, a drag overlay and keyboard accessibility. Full code.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'dnd-kit', 'Kanban', 'Drag and drop'],
    relatedCase: 'crm-kanban-board',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'This is the hands-on companion to my article on building the CRM Kanban board at WizCommerce. Here the focus is the drag-and-drop layer itself, using dnd-kit — a lightweight React library with pointer, touch and keyboard support built in.',
      },
      { type: 'h2', id: 'setup', text: 'Install and model the board' },
      {
        type: 'code',
        lang: 'bash',
        code: `npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`,
      },
      {
        type: 'code',
        lang: 'ts',
        code: `type Card = { id: string; title: string }
type Board = Record<string, Card[]>   // column id -> ordered cards

const initial: Board = {
  todo: [{ id: 'c1', title: 'Call Acme' }, { id: 'c2', title: 'Send quote' }],
  doing: [{ id: 'c3', title: 'Negotiate terms' }],
  done: [],
}`,
      },
      { type: 'h2', id: 'context', text: 'DndContext, sensors and sortable columns' },
      {
        type: 'code',
        lang: 'tsx',
        code: `import {
  DndContext, DragOverlay, KeyboardSensor, PointerSensor, closestCorners,
  useSensor, useSensors, type DragEndEvent, type DragOverEvent, type DragStartEvent,
} from '@dnd-kit/core'
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'

function KanbanBoard() {
  const [board, setBoard] = useState(initial)
  const [activeId, setActiveId] = useState<string | null>(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }), // clicks still work
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )
  const columnOf = (id: string) =>
    id in board ? id : Object.keys(board).find((col) => board[col].some((c) => c.id === id))

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners}
      onDragStart={(e: DragStartEvent) => setActiveId(String(e.active.id))}
      onDragOver={onDragOver} onDragEnd={onDragEnd}>
      {Object.entries(board).map(([col, cards]) => (
        <SortableContext key={col} id={col} items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          <Column id={col} cards={cards} />
        </SortableContext>
      ))}
      <DragOverlay>{activeId ? <CardView id={activeId} /> : null}</DragOverlay>
    </DndContext>
  )
}`,
      },
      { type: 'h2', id: 'between', text: 'Moving cards between columns' },
      {
        type: 'p',
        text: 'Reordering inside a column happens on drop. Moving to another column happens while dragging, in onDragOver, so the card visibly jumps into the new column as you hover it.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `function onDragOver({ active, over }: DragOverEvent) {
  if (!over) return
  const from = columnOf(String(active.id)), to = columnOf(String(over.id))
  if (!from || !to || from === to) return
  setBoard((b) => {
    const card = b[from].find((c) => c.id === active.id)!
    const index = b[to].findIndex((c) => c.id === over.id)
    const next = [...b[to]]
    next.splice(index < 0 ? next.length : index, 0, card)
    return { ...b, [from]: b[from].filter((c) => c.id !== active.id), [to]: next }
  })
}

function onDragEnd({ active, over }: DragEndEvent) {
  setActiveId(null)
  if (!over) return
  const col = columnOf(String(active.id))!
  const oldIndex = board[col].findIndex((c) => c.id === active.id)
  const newIndex = board[col].findIndex((c) => c.id === over.id)
  if (newIndex >= 0 && oldIndex !== newIndex)
    setBoard((b) => ({ ...b, [col]: arrayMove(b[col], oldIndex, newIndex) }))
  // then persist: PATCH /cards/:id { columnId: col, rank }
}`,
      },
      { type: 'h2', id: 'card', text: 'The sortable card' },
      {
        type: 'code',
        lang: 'tsx',
        code: `import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function SortableCard({ card }: { card: Card }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: card.id })
  return (
    <li ref={setNodeRef} {...attributes} {...listeners}
      style={{ transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.4 : 1 }}>
      {card.title}
    </li>
  )
}`,
      },
      { type: 'h2', id: 'empty', text: 'Empty columns need a drop target' },
      {
        type: 'p',
        text: 'A column with no cards has nothing to hover over. Register the column itself as a droppable (useDroppable({ id: columnId })) so cards can land in it — that is why columnOf() also accepts a column id.',
      },
      { type: 'h2', id: 'tips', text: 'Production tips' },
      {
        type: 'ul',
        items: [
          'An activation distance on the pointer sensor keeps clicks on a card working.',
          'DragOverlay renders the dragged card above everything, so it is never clipped by a scrolling column.',
          'Persist moves with a fractional rank per card, so a drop updates one row instead of renumbering a column.',
          'dnd-kit announces drags to screen readers; customise the announcements with your own card titles.',
        ],
      },
    ],
  },

  // ───────────────────────── Optimistic UI ─────────────────────────
  {
    slug: 'react-optimistic-ui-useoptimistic-rollback',
    title: 'Optimistic UI in React: useOptimistic, TanStack Query and safe rollback',
    seoTitle: 'Optimistic UI in React: useOptimistic and Rollback',
    description:
      'Make React apps feel instant with optimistic updates: React 19 useOptimistic, TanStack Query onMutate rollback, and the rules that keep data correct.',
    published: D,
    updated: D,
    tags: ['React', 'TypeScript', 'TanStack Query', 'Optimistic UI'],
    relatedCase: 'multi-cart-nextjs-fastapi',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Optimistic UI means showing the result of an action before the server confirms it. I rely on it for things like multi-cart quantities and Kanban moves at WizCommerce, where waiting for every request would make the product feel broken. React now has first-class support for it; here are the patterns that work.',
      },
      { type: 'h2', id: 'rule', text: 'The one rule' },
      {
        type: 'p',
        text: 'Update the UI immediately, but treat the server as the source of truth: if the request fails, put things back and tell the user; when it succeeds, replace your guess with what the server returned.',
      },
      { type: 'h2', id: 'useoptimistic', text: 'React 19: useOptimistic' },
      {
        type: 'p',
        text: 'useOptimistic gives you a temporary state that is shown while an async action (a transition) is running. When the action finishes, React drops the optimistic value and shows the real state again — so a failed request rolls back automatically.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `'use client'
import { useOptimistic, startTransition } from 'react'

function Quantity({ item, save }: { item: { id: string; qty: number }; save: (q: number) => Promise<void> }) {
  const [optimisticQty, setOptimisticQty] = useOptimistic(item.qty)

  const change = (qty: number) =>
    startTransition(async () => {
      setOptimisticQty(qty)   // shown immediately
      await save(qty)         // real state updates when this resolves; on error it reverts
    })

  return <QuantityInput value={optimisticQty} onChange={change} />
}`,
      },
      { type: 'h2', id: 'tanstack', text: 'TanStack Query: onMutate and rollback' },
      {
        type: 'p',
        text: 'With TanStack Query, write the optimistic value into the cache in onMutate, keep a snapshot, and restore it in onError. Invalidate on settle so the cache ends up matching the server either way.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `const queryClient = useQueryClient()

const setQty = useMutation({
  mutationFn: ({ id, qty }: { id: string; qty: number }) => api.put(\`/cart/items/\${id}\`, { qty }),
  onMutate: async ({ id, qty }) => {
    await queryClient.cancelQueries({ queryKey: ['cart'] })          // avoid overwrites
    const previous = queryClient.getQueryData<Cart>(['cart'])
    queryClient.setQueryData<Cart>(['cart'], (c) => c && {
      ...c, items: c.items.map((i) => (i.id === id ? { ...i, qty } : i)),
    })
    return { previous }
  },
  onError: (_err, _vars, ctx) => {
    if (ctx?.previous) queryClient.setQueryData(['cart'], ctx.previous)
    toast.error('Couldn’t update — changes reverted')
  },
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['cart'] }),
})`,
      },
      { type: 'h2', id: 'server', text: 'Make the server optimistic-friendly' },
      {
        type: 'ul',
        items: [
          'Idempotent writes: “set quantity to 5” is safe to retry; “add one” is not.',
          'Return the saved entity, so the client can replace its guess with the truth.',
          'Debounce rapid edits to the same field, so typing 120 sends one request.',
          'Use stable ids, so optimistic and confirmed rows reconcile without flicker.',
        ],
      },
      { type: 'h2', id: 'when-not', text: 'When not to be optimistic' },
      {
        type: 'p',
        text: 'Payments, irreversible deletes and anything where a wrong guess costs money or trust should wait for the server. Optimistic UI is for frequent, low-risk, easily reversible actions.',
      },
    ],
  },

  // ───────────────────────── Vercel caching ─────────────────────────
  {
    slug: 'nextjs-vercel-cache-control-headers',
    title: 'Next.js on Vercel: Cache-Control headers explained (and the vercel.json trap)',
    seoTitle: 'Next.js on Vercel: Cache-Control Headers Explained',
    description:
      'How caching works for a Next.js site on Vercel: CDN vs browser caching, which headers win, and how a forgotten vercel.json rule kept my site stale.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Vercel', 'Caching', 'Performance'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'While redesigning this portfolio I found the homepage was being sent with Cache-Control: public, max-age=86400. Browsers were told to keep it for a whole day — so after every deploy, returning visitors could see the old site for up to 24 hours. The culprit was a rule in vercel.json that I had forgotten about, overriding everything in next.config. Here is how caching actually works for Next.js on Vercel, and how to check yours.',
      },
      { type: 'h2', id: 'two-caches', text: 'Two caches: the browser and the CDN' },
      {
        type: 'ul',
        items: [
          'The browser cache lives on each visitor’s device. You cannot clear it remotely — once a page is cached there for a day, it stays for a day.',
          'Vercel’s edge cache (the CDN) is shared. Vercel purges it on every deployment, so new deploys are served immediately.',
          'That asymmetry is the whole lesson: long CDN caching is safe on Vercel; long browser caching of HTML is not.',
        ],
      },
      { type: 'h2', id: 'defaults', text: 'What Next.js does by default' },
      {
        type: 'p',
        text: 'For a statically rendered page, Vercel caches the HTML at the edge and sends browsers a header that makes them revalidate — for example Cache-Control: public, max-age=0, must-revalidate. Hashed assets under /_next/static get a one-year immutable cache, because their file names change whenever their content does. Those defaults are already right for most sites.',
      },
      { type: 'h2', id: 'precedence', text: 'Which headers win' },
      {
        type: 'ul',
        items: [
          'Headers in vercel.json are applied by the platform and can override what your Next.js app sends for the same path.',
          'CDN-Cache-Control and Vercel-CDN-Cache-Control control only the edge cache; Cache-Control still controls the browser.',
          'So a custom rule meant to speed things up can silently pin stale HTML in every visitor’s browser.',
        ],
      },
      { type: 'h2', id: 'check', text: 'Check what your site really sends' },
      {
        type: 'code',
        lang: 'bash',
        code: `curl -sI https://your-site.com/ | grep -iE 'cache-control|x-vercel-cache|age'

# Healthy for HTML on Vercel:
#   cache-control: public, max-age=0, must-revalidate
#   x-vercel-cache: HIT          <- served from the edge`,
      },
      { type: 'h2', id: 'fix', text: 'The fix' },
      {
        type: 'p',
        text: 'I removed the HTML rules from vercel.json and kept only the safe ones: a one-year immutable cache for hashed static assets, and a no-cache rule for the service worker file. After the deploy, the homepage header changed to max-age=0, must-revalidate within about 30 seconds.',
      },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "headers": [
    { "source": "/_next/static/(.*)",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }] },
    { "source": "/sw.js",
      "headers": [{ "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }] }
  ]
}`,
      },
      {
        type: 'note',
        text: 'Rule of thumb: let Vercel cache HTML at the edge, never ask browsers to keep HTML, and cache hashed assets forever.',
      },
    ],
  },

  // ───────────────────────── PageSpeed 100 ─────────────────────────
  {
    slug: 'nextjs-perfect-pagespeed-100-score',
    title: 'How I got a perfect 100 PageSpeed score on a Next.js portfolio',
    seoTitle: 'Next.js PageSpeed 100: How I Got a Perfect Score',
    description:
      'The exact changes that took my Next.js portfolio to 100/100/100/100 on PageSpeed mobile: LCP 0.9s, near-zero layout shift, and what I left alone.',
    published: D,
    updated: D,
    tags: ['Next.js', 'Performance', 'Core Web Vitals', 'SEO'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'This site scores 100 for Performance, Accessibility, Best Practices and SEO on PageSpeed Insights — on the mobile test, which emulates a mid-range phone on slow 4G. Largest Contentful Paint is 0.9 s and layout shift is effectively zero. None of it needed exotic tricks; it came from a handful of decisions, listed here so you can copy them.',
      },
      { type: 'h2', id: 'static', text: '1. Render everything statically' },
      {
        type: 'p',
        text: 'Every page — home, case studies, articles — is pre-rendered at build time (export const dynamic = \'force-static\' plus generateStaticParams for dynamic routes). The CDN serves finished HTML, so time to first byte is tiny and there is no server work per visit.',
      },
      { type: 'h2', id: 'lcp', text: '2. Never hide the LCP element' },
      {
        type: 'p',
        text: 'My biggest single win was the least obvious. Headlines faded in from opacity: 0, which looks nice but delays Largest Contentful Paint until the animation finishes. I changed the entrance animation to a short slide only, keeping text at full opacity from the first frame. Motion stays; LCP no longer waits for it.',
      },
      {
        type: 'code',
        lang: 'css',
        code: `/* Before: text invisible until the animation ends (hurts LCP) */
@keyframes fade-up { from { opacity: 0; transform: translateY(16px) } }

/* After: visible immediately, only settles into place */
@keyframes settle { from { transform: translateY(10px) } to { transform: none } }
.fade-in { animation: settle 0.9s cubic-bezier(.22,1,.36,1) both; }`,
      },
      { type: 'h2', id: 'fonts', text: '3. Self-host fonts with next/font' },
      {
        type: 'p',
        text: 'next/font downloads Google Fonts at build time and serves them from your own domain with size-adjusted fallbacks, which removes a third-party request and prevents layout shift when the font swaps in. A font used in only one place (a monospace in the ⌘K menu here) is set to preload: false.',
      },
      { type: 'h2', id: 'css', text: '4. Inline the CSS' },
      {
        type: 'p',
        text: 'With experimental.inlineCss in next.config, the (small) Tailwind stylesheet is inlined into the HTML, removing a render-blocking request.',
      },
      { type: 'h2', id: 'js', text: '5. Ship less JavaScript' },
      {
        type: 'ul',
        items: [
          'Keep pages as Server Components; only small interactive pieces are client components.',
          'Load rarely used UI on demand: the ⌘K command palette is fetched with next/dynamic only when someone presses ⌘K.',
          'Remove libraries you no longer use — I dropped animation, icon and utility packages during the redesign.',
        ],
      },
      { type: 'h2', id: 'cls', text: '6. Reserve space for everything' },
      {
        type: 'p',
        text: 'Images use next/image with explicit sizes, and nothing is injected above content after load. That is how layout shift ends up at 0.001.',
      },
      { type: 'h2', id: 'leftover', text: 'What I deliberately left' },
      {
        type: 'ul',
        items: [
          '“Legacy JavaScript” (~14 KiB): Next.js’s built-in polyfills, shipped by every Next.js app — not worth patching the framework for.',
          '“Unused JavaScript” in React DOM: framework code paths a single page doesn’t run.',
          'A strict nonce-based CSP: it would force per-request rendering and cost more performance than it gains here.',
        ],
      },
      {
        type: 'note',
        text: 'Measure on mobile, fix what actually blocks the largest paint, and resist chasing unscored hints at the cost of real speed.',
      },
    ],
  },
]
