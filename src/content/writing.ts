/**
 * Engineering writing — in-depth articles that can rank for searches that
 * don't include your name ("ag-grid ssrm example", "wordpress to nextjs").
 *
 * DRAFTS: a post with `draft: true` is built but hidden — noindex, left out of
 * the sitemap, the writing index, navigation and llms.txt. Read it at
 * /writing/<slug>, edit anything that isn't exactly how you did it, add your
 * own numbers and lessons, then set `draft: false` and bump `updated`.
 */

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'code'; lang: string; code: string }
  | { type: 'note'; text: string }

export type Post = {
  slug: string
  title: string
  /** <title>, used as-is (no name suffix) — keep under 60 chars */
  seoTitle: string
  /** meta description, under ~155 chars */
  description: string
  published: string
  updated: string
  tags: string[]
  /** case study this article expands on */
  relatedCase?: string
  draft: boolean
  body: Block[]
}

import { MORE_POSTS } from './writing-posts'
import { BATCH_2 } from './writing-posts-2'
import { BATCH_3 } from './writing-posts-3'
import { BATCH_4 } from './writing-posts-4'
import { BATCH_5 } from './writing-posts-5'
import { BATCH_6 } from './writing-posts-6'
import { BATCH_7 } from './writing-posts-7'
import { BATCH_8 } from './writing-posts-8'
import { BATCH_9 } from './writing-posts-9'
import { BATCH_10 } from './writing-posts-10'

const FIRST_POSTS: Post[] = [
  {
    slug: 'ag-grid-server-side-row-model-guide',
    title: 'AG Grid Server-Side Row Model (SSRM): a practical tutorial for 500K+ rows',
    seoTitle: 'AG Grid Server-Side Row Model (SSRM): Complete Guide + Code',
    description:
      'AG Grid SSRM explained with working React and FastAPI code: the datasource, getRows, server-side sorting and filtering, and cache settings for 500K+ rows.',
    published: '2026-11-29',
    updated: '2026-11-29',
    tags: ['AG Grid', 'React', 'TypeScript', 'FastAPI', 'Performance'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'At WizCommerce I work on enterprise B2B commerce products where operations teams live inside data grids — product catalogs, orders, customers. Some of those tables run past 500,000 rows. Loading that into the browser up front is not an option, but people still expect to sort, filter and scroll as if every row were there. Ag-Grid’s Server-Side Row Model (SSRM) is how we make that work across three products. This guide covers the parts that matter in practice.',
      },
      { type: 'h2', id: 'when', text: 'When the Server-Side Row Model is the right choice' },
      {
        type: 'p',
        text: 'Ag-Grid ships several row models. The default Client-Side Row Model keeps every row in memory, which is perfect up to tens of thousands of rows. Once the dataset is too large to download, too large to hold in memory, or changes too often to snapshot, you want the server to own the data. SSRM is built for exactly that: the grid asks for rows in blocks as the user scrolls, and every sort, filter and group becomes a parameter in a request to your API.',
      },
      {
        type: 'ul',
        items: [
          'Datasets in the hundreds of thousands or millions of rows.',
          'Sorting and filtering that must reflect the full dataset, not just loaded rows.',
          'Data that lives in a database you can query efficiently with ORDER BY, WHERE and LIMIT.',
        ],
      },
      {
        type: 'note',
        text: 'SSRM is part of AG Grid Enterprise, so it needs an Enterprise licence.',
      },
      { type: 'h2', id: 'datasource', text: 'The datasource contract' },
      {
        type: 'p',
        text: 'Everything in SSRM flows through one object: the server-side datasource. The grid calls its getRows method whenever it needs a block of rows. The request describes exactly what is on screen — which rows, in what order, with which filters — and you answer with those rows plus the total count, so the scrollbar is sized correctly.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `import type { IServerSideDatasource } from 'ag-grid-community'

const datasource: IServerSideDatasource = {
  async getRows(params) {
    const { startRow, endRow, sortModel, filterModel } = params.request
    try {
      const res = await fetch('/api/products/rows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ startRow, endRow, sortModel, filterModel }),
      })
      const { rows, total } = await res.json()
      params.success({ rowData: rows, rowCount: total })
    } catch {
      params.fail()
    }
  },
}

<AgGridReact
  rowModelType='serverSide'
  serverSideDatasource={datasource}
  cacheBlockSize={100}
  maxBlocksInCache={20}
  blockLoadDebounceMillis={150}
  columnDefs={columnDefs}
/>`,
      },
      {
        type: 'p',
        text: 'Three settings do most of the work. cacheBlockSize is how many rows each request returns. maxBlocksInCache caps how many blocks stay in memory, so memory stays flat however far someone scrolls. blockLoadDebounceMillis waits a moment before loading while the user is dragging the scrollbar, so a fast scroll doesn’t fire a request for every block it passes.',
      },
      { type: 'h2', id: 'server', text: 'Sorting and filtering on the server' },
      {
        type: 'p',
        text: 'The grid sends sortModel and filterModel as plain JSON. The server’s job is to translate them into a query — and to do it safely. Never interpolate a column name from the request into SQL: map it through an allow-list of sortable and filterable columns, and pass values as bound parameters.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

# Only these grid columns may be sorted or filtered, mapped to real DB columns.
COLUMNS = {"name": "p.name", "sku": "p.sku", "price": "p.price", "updatedAt": "p.updated_at"}

class SortItem(BaseModel):
    colId: str
    sort: str  # "asc" | "desc"

class RowsRequest(BaseModel):
    startRow: int
    endRow: int
    sortModel: list[SortItem] = []
    filterModel: dict = {}

@app.post("/api/products/rows")
async def rows(req: RowsRequest):
    order = [
        f"{COLUMNS[s.colId]} {'DESC' if s.sort == 'desc' else 'ASC'}"
        for s in req.sortModel
        if s.colId in COLUMNS
    ] or ["p.id ASC"]

    where, args = [], {}
    for col, f in req.filterModel.items():
        if col in COLUMNS and f.get("type") == "contains":
            where.append(f"{COLUMNS[col]} ILIKE :{col}")
            args[col] = f"%{f['filter']}%"

    limit = max(0, min(req.endRow - req.startRow, 500))
    # run: SELECT ... WHERE {where} ORDER BY {order} LIMIT :limit OFFSET :offset
    # and: SELECT count(*) ... WHERE {where}
    ...`,
      },
      {
        type: 'p',
        text: 'Always add a stable tie-breaker such as the primary key to ORDER BY. Without it, rows with equal sort values can shuffle between requests and appear twice or disappear as the user scrolls.',
      },
      { type: 'h2', id: 'performance', text: 'Keeping it fast at 500K+ rows' },
      {
        type: 'ul',
        items: [
          'Index the columns people actually sort and filter by; a sort on an unindexed column turns every block request into a full scan.',
          'Count separately and cheaply. The row count only changes when filters change, so it doesn’t need to be recomputed for every block.',
          'Cap the page size on the server, whatever the client asks for.',
          'For very deep scrolling, keyset pagination (WHERE id > last_seen) scales better than large OFFSETs.',
          'Batch and debounce requests so fast scrolling and quick filter changes don’t flood the API.',
        ],
      },
      { type: 'h2', id: 'refresh', text: 'Refreshing after edits' },
      {
        type: 'p',
        text: 'When data changes underneath the grid — an import finishes, someone edits a product — call api.refreshServerSide() to reload the visible blocks, or pass { purge: true } to drop the cache entirely. Refreshing only what’s visible keeps the grid responsive instead of resetting the user’s scroll position.',
      },
      { type: 'h2', id: 'reuse', text: 'One pattern, many grids' },
      {
        type: 'p',
        text: 'The biggest win for us was not any single setting but building the datasource, request shape and server translation once and reusing them across products. A new grid becomes a column definition plus an allow-list, and every performance fix lands everywhere at the same time.',
      },
    ],
  },
]

export const POSTS: Post[] = [...FIRST_POSTS, ...MORE_POSTS, ...BATCH_2, ...BATCH_3, ...BATCH_4, ...BATCH_5, ...BATCH_6, ...BATCH_7, ...BATCH_8, ...BATCH_9, ...BATCH_10]

export const PUBLISHED_POSTS = POSTS.filter((p) => !p.draft)
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

/** Related reading: articles sharing tags or the same case study, best matches first. */
export function relatedPosts(slug: string, n = 3) {
  const self = getPost(slug)
  if (!self) return []
  return PUBLISHED_POSTS.filter((p) => p.slug !== slug)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => self.tags.includes(t)).length + (self.relatedCase && p.relatedCase === self.relatedCase ? 2 : 0),
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.p)
}

/** Articles to feature on the homepage, in order (skipped if unpublished). */
export const FEATURED_POSTS = [
  'ag-grid-server-side-row-model-guide',
  'ag-grid-infinite-vs-server-side-row-model',
  'nextjs-perfect-pagespeed-100-score',
  'dnd-kit-kanban-board-react-typescript',
  'multi-tenant-saas-nextjs-prisma',
  'react-optimistic-ui-useoptimistic-rollback',
]
  .map((s) => PUBLISHED_POSTS.find((p) => p.slug === s))
  .filter((p): p is Post => Boolean(p))

/** The published article that expands on a case study, if any. */
export const postForCase = (caseSlug: string) => PUBLISHED_POSTS.find((p) => p.relatedCase === caseSlug)
