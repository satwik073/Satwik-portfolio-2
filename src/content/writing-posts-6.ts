/**
 * Sixth batch — backend and database fundamentals (FastAPI, PostgreSQL,
 * Prisma, API design, real-time transport) plus team workflow articles
 * (Git, sprints, AI-assisted development).
 */
import type { Post } from './writing'

const D = '2026-12-08'

export const BATCH_6: Post[] = [
  // ───────────────────────── FastAPI + SQLAlchemy async ─────────────────────────
  {
    slug: 'fastapi-postgresql-sqlalchemy-async',
    title: 'FastAPI with PostgreSQL and SQLAlchemy 2.0 async: a clean starting setup',
    seoTitle: 'FastAPI PostgreSQL SQLAlchemy 2.0 Async Setup',
    description:
      'A clean FastAPI + PostgreSQL setup with SQLAlchemy 2.0 async: engine, async_sessionmaker, typed models, a session dependency, lifespan and Alembic.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Python', 'PostgreSQL', 'SQLAlchemy'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'FastAPI and PostgreSQL are a natural pair, and SQLAlchemy 2.0 finally makes async database access feel first-class. The first hour of a new project still decides a lot, though: how the engine is created, how sessions are scoped to requests, and how the app starts and shuts down. This is the setup I reach for — small enough to read in one sitting, and structured so it doesn’t need rewriting once the project grows.',
      },
      { type: 'h2', id: 'the-pieces', text: 'The pieces and how they fit together' },
      {
        type: 'p',
        text: 'Four things do the work. An async engine owns the connection pool. A session factory creates one AsyncSession per request. Declarative models describe tables with type hints. A FastAPI dependency hands each request its session and guarantees it’s closed afterwards. For the driver, asyncpg is the usual choice with PostgreSQL; SQLAlchemy picks it from the postgresql+asyncpg URL scheme.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `pip install "fastapi[standard]" "sqlalchemy[asyncio]" asyncpg alembic pydantic-settings`,
      },
      { type: 'h2', id: 'engine-and-session', text: 'The engine and the session factory' },
      {
        type: 'code',
        lang: 'python',
        code: `# app/db.py
from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine
from sqlalchemy.orm import DeclarativeBase

from app.config import settings

engine = create_async_engine(
    settings.database_url,  # postgresql+asyncpg://user:pass@host:5432/app
    pool_size=10,
    max_overflow=5,
    pool_pre_ping=True,
)

SessionLocal = async_sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass`,
      },
      {
        type: 'p',
        text: 'Create the engine once, at module level. It’s lazy, so importing it doesn’t open a connection. pool_pre_ping checks each connection before handing it out, which avoids confusing errors after the database or a proxy has dropped idle connections. Tune pool_size and max_overflow against your database’s connection limit, multiplied by the number of app workers you run.',
      },
      {
        type: 'p',
        text: 'expire_on_commit=False matters more in async code than anywhere else. By default, a commit expires every loaded attribute, so the next attribute access triggers a refresh query. In synchronous code that happens silently; with AsyncSession, implicit IO raises a MissingGreenlet error instead. Keeping objects populated after commit lets you return them straight from an endpoint.',
      },
      { type: 'h2', id: 'typed-models', text: 'Typed models with Mapped and mapped_column' },
      {
        type: 'code',
        lang: 'python',
        code: `# app/models.py
from datetime import datetime

from sqlalchemy import ForeignKey, String, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db import Base


class Customer(Base):
    __tablename__ = "customers"

    id: Mapped[int] = mapped_column(primary_key=True)
    email: Mapped[str] = mapped_column(String(255), unique=True)
    name: Mapped[str] = mapped_column(String(120))
    created_at: Mapped[datetime] = mapped_column(server_default=func.now())

    orders: Mapped[list["Order"]] = relationship(back_populates="customer")


class Order(Base):
    __tablename__ = "orders"

    id: Mapped[int] = mapped_column(primary_key=True)
    customer_id: Mapped[int] = mapped_column(ForeignKey("customers.id"), index=True)
    total_cents: Mapped[int]
    note: Mapped[str | None]

    customer: Mapped[Customer] = relationship(back_populates="orders")`,
      },
      {
        type: 'p',
        text: 'The Mapped annotation drives both the column type and nullability: Mapped[str] becomes NOT NULL, Mapped[str | None] becomes nullable. Two small habits pay off early. Store money as integer cents to avoid floating-point surprises, and add index=True to foreign key columns — PostgreSQL indexes primary keys and unique constraints automatically, but not the referencing side of a foreign key.',
      },
      { type: 'h2', id: 'session-dependency', text: 'One session per request with Depends' },
      {
        type: 'code',
        lang: 'python',
        code: `# app/deps.py
from collections.abc import AsyncIterator
from typing import Annotated

from fastapi import Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.db import SessionLocal


async def get_session() -> AsyncIterator[AsyncSession]:
    async with SessionLocal() as session:
        yield session


SessionDep = Annotated[AsyncSession, Depends(get_session)]`,
      },
      {
        type: 'p',
        text: 'The async with block closes the session and returns its connection to the pool even when the handler raises, and anything left uncommitted is rolled back. The Annotated alias keeps route signatures short. One rule to remember: an AsyncSession is not safe for concurrent use, so never share a single session across tasks started with asyncio.gather. If you need parallel queries, give each task its own session.',
      },
      { type: 'h2', id: 'lifespan-and-queries', text: 'Lifespan and the first queries' },
      {
        type: 'code',
        lang: 'python',
        code: `# app/main.py
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import selectinload

from app.db import engine
from app.deps import SessionDep
from app.models import Customer
from app.schemas import CustomerIn, CustomerOut, CustomerWithOrders


@asynccontextmanager
async def lifespan(app: FastAPI):
    yield                    # startup work goes before the yield
    await engine.dispose()   # close pooled connections on shutdown


app = FastAPI(lifespan=lifespan)


@app.get("/customers/{customer_id}", response_model=CustomerWithOrders)
async def get_customer(customer_id: int, session: SessionDep):
    stmt = (
        select(Customer)
        .where(Customer.id == customer_id)
        .options(selectinload(Customer.orders))
    )
    customer = await session.scalar(stmt)
    if customer is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    return customer


@app.get("/customers", response_model=list[CustomerOut])
async def list_customers(session: SessionDep, limit: int = 50):
    result = await session.scalars(select(Customer).order_by(Customer.id).limit(limit))
    return result.all()


@app.post("/customers", response_model=CustomerOut, status_code=201)
async def create_customer(payload: CustomerIn, session: SessionDep):
    customer = Customer(**payload.model_dump())
    session.add(customer)
    await session.commit()
    await session.refresh(customer)  # load server defaults such as created_at
    return customer`,
      },
      {
        type: 'p',
        text: 'The lifespan context manager replaces the older startup and shutdown event hooks. In the queries, select() is the 2.0-style API for everything; session.scalar returns the first object or None, and session.scalars gives you a result you can call .all() on. Relationships are the async trap: accessing customer.orders without loading it first would trigger lazy loading and fail. selectinload fetches the related rows in a second query using IN, which is the eager-loading strategy SQLAlchemy recommends for collections. The same idea — load relations deliberately, never by accident — applies to any ORM, and pagination for list endpoints deserves its own design rather than a bare limit.',
      },
      { type: 'h2', id: 'alembic-migrations', text: 'Migrations with Alembic’s async template' },
      {
        type: 'code',
        lang: 'bash',
        code: `alembic init -t async migrations
# in migrations/env.py: import app.models and set target_metadata = Base.metadata
alembic revision --autogenerate -m "create customers and orders"
alembic upgrade head`,
      },
      {
        type: 'p',
        text: 'The async template generates an env.py that runs migrations through an async engine, so you can reuse the same database URL. Import your models module in env.py, or autogenerate won’t see the tables. Always read the generated migration before applying it — autogenerate is a draft, not a source of truth — and avoid Base.metadata.create_all outside of tests.',
      },
      { type: 'h2', id: 'setup-checklist', text: 'Setup checklist' },
      {
        type: 'ul',
        items: [
          'One create_async_engine per process, with pool_pre_ping and a pool sized for your database’s connection limit.',
          'async_sessionmaker with expire_on_commit=False, and one session per request through a yield dependency.',
          'Mapped and mapped_column for typed models; index foreign key columns yourself.',
          'Load relationships explicitly with selectinload; treat MissingGreenlet as “I lazy-loaded by accident”.',
          'Dispose the engine in lifespan, and manage schema changes with Alembic’s async template.',
        ],
      },
    ],
  },

  // ───────────────────────── PostgreSQL indexes ─────────────────────────
  {
    slug: 'postgresql-indexes-sorting-filtering-explain',
    title: 'PostgreSQL indexes for sorting and filtering big tables, with EXPLAIN ANALYZE',
    seoTitle: 'PostgreSQL Index for ORDER BY and WHERE: EXPLAIN ANALYZE',
    description:
      'How to index big PostgreSQL tables for sorting and filtering: reading EXPLAIN ANALYZE, composite column order, partial, covering and trigram indexes.',
    published: D,
    updated: D,
    tags: ['PostgreSQL', 'SQL', 'Performance', 'Databases'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Server-side data grids move all the hard work into the database. Every combination of sort column and filter the user picks becomes a query shape, and on a table with hundreds of thousands of rows the difference between a good and a bad index is the difference between instant and unusable. Designing Ag-Grid SSRM workflows over 500K+ records taught me to stop guessing and read query plans instead. This article is about that process: read the plan, then build the index the plan is asking for.',
      },
      { type: 'h2', id: 'read-the-plan', text: 'Read the plan before adding an index' },
      {
        type: 'code',
        lang: 'sql',
        code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, name, price, updated_at
FROM products
WHERE tenant_id = 42 AND status = 'active'
ORDER BY updated_at DESC, id DESC
LIMIT 50;`,
      },
      {
        type: 'p',
        text: 'EXPLAIN shows the planner’s estimates; adding ANALYZE actually runs the query and reports real row counts and timings. Because it really executes, wrap any UPDATE or DELETE you analyse in BEGIN … ROLLBACK. BUFFERS adds how many pages came from cache versus disk, which explains a lot of “fast on my machine, slow in production” cases. Without a suitable index, a plan for the query above typically looks like this (trimmed):',
      },
      {
        type: 'code',
        lang: 'text',
        code: `Limit
  ->  Sort
        Sort Key: updated_at DESC, id DESC
        Sort Method: top-N heapsort
        ->  Seq Scan on products
              Filter: ((tenant_id = 42) AND (status = 'active'::text))
              Rows Removed by Filter: ...`,
      },
      {
        type: 'ul',
        items: [
          'Seq Scan with a large “Rows Removed by Filter”: the database read the whole table to find a few matching rows.',
          'A Sort node under Limit: every matching row was sorted just to return 50. “external merge Disk” in Sort Method means it spilled to disk.',
          'Estimated rows far from actual rows: statistics are stale or the planner can’t model the filter; run ANALYZE on the table before tuning anything else.',
          'Index Scan or Index Only Scan feeding Limit directly, with no Sort node: this is what you want for paged grid queries.',
        ],
      },
      { type: 'h2', id: 'composite-column-order', text: 'Composite indexes: equality columns first, then the sort' },
      {
        type: 'code',
        lang: 'sql',
        code: `CREATE INDEX CONCURRENTLY products_tenant_status_updated_idx
  ON products (tenant_id, status, updated_at DESC, id DESC);`,
      },
      {
        type: 'p',
        text: 'With the equality columns leading, every row for tenant 42 with status active sits in one contiguous range of the index, already ordered by updated_at. PostgreSQL walks the first 50 entries and stops — the Sort node disappears and the cost no longer grows with the size of the table. Put the sort columns first and that property is lost. The id tie-breaker keeps the order unique, which stable pagination depends on.',
      },
      {
        type: 'p',
        text: 'Direction matters less than people expect: a B-tree can be scanned backwards, so an index on (updated_at) serves both ASC and DESC. It matters when directions are mixed — ORDER BY priority DESC, created_at ASC needs an index declared with those same directions — and with NULLs. DESC defaults to NULLS FIRST, so a query asking for NULLS LAST needs an index that says so.',
      },
      { type: 'h2', id: 'range-filters', text: 'Range filters and the column that breaks the order' },
      {
        type: 'p',
        text: 'Add a range filter, such as price BETWEEN 10 AND 50, and you have to choose. An index on (tenant_id, price, updated_at) narrows by price efficiently, but rows across that price range are not in updated_at order, so a sort comes back. An index on (tenant_id, updated_at) returns rows in order and filters price as it goes, stopping once it has 50 matches. Which wins depends on selectivity: if the range keeps a small fraction of rows, narrowing first and sorting a few is cheap; if it keeps most rows, walking in sort order and stopping early wins. Create the candidate, run EXPLAIN ANALYZE with realistic values, and let the numbers decide.',
      },
      { type: 'h2', id: 'specialised-indexes', text: 'Partial, covering and trigram indexes' },
      {
        type: 'code',
        lang: 'sql',
        code: `-- Partial: index only the rows a view actually queries
CREATE INDEX CONCURRENTLY orders_open_created_idx
  ON orders (tenant_id, created_at DESC)
  WHERE status = 'open';

-- Covering: answer the query from the index without visiting the table
CREATE INDEX CONCURRENTLY products_tenant_sku_idx
  ON products (tenant_id, sku) INCLUDE (name, price);

-- Substring search: name ILIKE '%chair%'
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX CONCURRENTLY products_name_trgm_idx
  ON products USING gin (name gin_trgm_ops);`,
      },
      {
        type: 'ul',
        items: [
          'A partial index is smaller and cheaper to maintain, but the planner only uses it when the query’s WHERE clause implies the index predicate.',
          'INCLUDE columns enable Index Only Scans; they work best on tables that are vacuumed regularly, because the visibility map decides whether the table must still be checked.',
          'A B-tree can’t help with a leading wildcard like ILIKE ‘%chair%’. A trigram GIN index can, which makes it the usual answer for “contains” filters in grids.',
          'CREATE INDEX CONCURRENTLY avoids blocking writes on a live table. It can’t run inside a transaction block, so some migration tools need it in its own migration.',
        ],
      },
      { type: 'h2', id: 'grid-index-strategy', text: 'An index strategy for data grids' },
      {
        type: 'p',
        text: 'You can’t index every column in both directions under every filter, and you shouldn’t try: each index slows down inserts and updates and takes storage. Start from how people use the screen. Index the default sort with the filters that are always present, such as tenant and status. Limit sortable and filterable columns to an allow-list on the API side so the set of query shapes stays finite. Then measure: pg_stat_statements shows which queries actually cost the most time, and pg_stat_user_indexes shows which indexes are never used.',
      },
      {
        type: 'code',
        lang: 'sql',
        code: `-- Indexes that are rarely or never scanned are candidates for removal
SELECT relname AS table_name, indexrelname AS index_name, idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan ASC
LIMIT 20;`,
      },
      {
        type: 'note',
        text: 'Practical loop: capture the slow query with real parameters, run EXPLAIN (ANALYZE, BUFFERS), look for Seq Scans and Sort nodes under Limit, add one composite index with equality columns first and sort columns last, then re-run the plan. One index at a time, verified each time.',
      },
    ],
  },

  // ───────────────────────── REST API design ─────────────────────────
  {
    slug: 'rest-api-design-for-frontend-teams',
    title: 'REST API design for frontend teams: errors, pagination, filtering and idempotency',
    seoTitle: 'REST API Design Best Practices for Frontend Developers',
    description:
      'REST API conventions frontend teams love: one error format, predictable status codes, pagination and filtering rules, and idempotency keys for POSTs.',
    published: D,
    updated: D,
    tags: ['API Design', 'REST', 'FastAPI', 'TypeScript'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Most of my work sits on both sides of the API: React and Next.js on the frontend, FastAPI and Node.js on the backend. The APIs that are pleasant to build UIs on aren’t the cleverest ones; they’re the most predictable. Every endpoint fails the same way, paginates the same way and filters the same way, so the frontend writes each piece of plumbing once. These are the conventions I’d agree on before the first endpoint ships.',
      },
      { type: 'h2', id: 'one-error-format', text: 'One error format for every endpoint' },
      {
        type: 'p',
        text: 'The worst API errors are the inconsistent ones: a string here, { message } there, an HTML page from the proxy somewhere else. Pick one shape and use it everywhere. RFC 9457 (Problem Details for HTTP APIs) is a good default because it’s a standard, it has a media type, application/problem+json, and it allows extension fields such as per-field validation errors.',
      },
      {
        type: 'code',
        lang: 'json',
        code: `{
  "type": "https://api.example.com/problems/validation",
  "title": "Request validation failed",
  "status": 422,
  "detail": "2 fields are invalid",
  "errors": [
    { "field": "email", "message": "Must be a valid email address" },
    { "field": "quantity", "message": "Must be at least 1" }
  ]
}`,
      },
      {
        type: 'p',
        text: 'The frontend can now map errors onto form fields generically, show title as a toast for everything else, and log type for debugging. Status codes then carry the category, so the UI can react without parsing text:',
      },
      {
        type: 'ul',
        items: [
          '400 for malformed requests and 422 for well-formed requests that fail validation.',
          '401 when the user isn’t authenticated (redirect to login), 403 when they are but aren’t allowed (show a message, don’t redirect).',
          '404 for missing resources, 409 for conflicts such as a duplicate SKU or a stale version.',
          '429 with a Retry-After header for rate limits, and 5xx only for genuine server faults the user can retry.',
        ],
      },
      { type: 'h2', id: 'errors-in-fastapi', text: 'Enforcing the error shape in FastAPI' },
      {
        type: 'code',
        lang: 'python',
        code: `from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

app = FastAPI()


@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    errors = [
        {"field": ".".join(str(p) for p in e["loc"][1:]), "message": e["msg"]}
        for e in exc.errors()
    ]
    return JSONResponse(
        status_code=422,
        media_type="application/problem+json",
        content={
            "type": "https://api.example.com/problems/validation",
            "title": "Request validation failed",
            "status": 422,
            "errors": errors,
        },
    )`,
      },
      {
        type: 'p',
        text: 'Register similar handlers for HTTPException and for your own domain exceptions, and add a catch-all that returns a generic 500 problem without leaking stack traces. Once the handlers exist, individual routes just raise and never format errors themselves.',
      },
      { type: 'h2', id: 'pagination-and-filtering', text: 'Pagination, filtering and sorting conventions' },
      {
        type: 'p',
        text: 'Choose one pagination envelope and use it on every list endpoint. Whether it’s offset or cursor based is a separate decision with real trade-offs; what matters to the frontend is that the shape never changes. A response like { items, next_cursor } or { items, total, limit, offset } lets one generic hook or table component handle every list in the app.',
      },
      {
        type: 'ul',
        items: [
          'Filters as plain query parameters: ?status=active&category_id=12. Repeat a parameter for multiple values: ?status=active&status=draft.',
          'Ranges with explicit suffixes: ?price_min=10&price_max=50, ?created_after=2026-01-01.',
          'Sorting as one parameter with a minus for descending: ?sort=-created_at,name.',
          'Validate sort and filter fields against an allow-list and return 422 for unknown ones, instead of silently ignoring them.',
          'Cap limit on the server; never trust the client to ask for a sensible page size.',
        ],
      },
      { type: 'h2', id: 'idempotency-keys', text: 'Idempotency keys for safe retries' },
      {
        type: 'p',
        text: 'GET, PUT and DELETE are idempotent by definition; POST is not. When a “Place order” request times out, the client doesn’t know whether it succeeded, and retrying might create a second order. The fix, popularised by payment APIs, is an Idempotency-Key header: the client generates a unique key per user action, sends it with every retry of that action, and the server stores the first response under the key and replays it for repeats.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `from typing import Annotated

from fastapi import Header
from fastapi.responses import JSONResponse
from sqlalchemy import select


@app.post("/orders", status_code=201)
async def create_order(
    payload: OrderIn,
    session: SessionDep,
    idempotency_key: Annotated[str, Header()],  # reads the Idempotency-Key header
):
    previous = await session.scalar(
        select(IdempotencyRecord).where(IdempotencyRecord.key == idempotency_key)
    )
    if previous:
        return JSONResponse(previous.response_body, status_code=previous.status_code)

    order = Order(**payload.model_dump())
    session.add(order)
    await session.flush()  # assigns order.id
    body = {"id": order.id, "status": order.status}
    session.add(IdempotencyRecord(key=idempotency_key, status_code=201, response_body=body))
    await session.commit()  # the order and the key are saved atomically
    return body`,
      },
      {
        type: 'p',
        text: 'Put a unique constraint on the key column so two concurrent retries can’t both insert; the loser gets an integrity error and can return 409 or re-read the stored response. Scope keys to the authenticated user, expire old records, and ideally store a hash of the request body so a reused key with a different payload is rejected rather than replayed.',
      },
      { type: 'h2', id: 'typed-client', text: 'A typed client that uses all of this' },
      {
        type: 'code',
        lang: 'ts',
        code: `export type Problem = {
  type?: string
  title: string
  status?: number
  detail?: string
  errors?: { field: string; message: string }[]
}

export class ApiError extends Error {
  constructor(readonly status: number, readonly problem: Problem) {
    super(problem.title)
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init.headers },
  })
  if (!res.ok) {
    const problem: Problem = await res.json().catch(() => ({ title: res.statusText }))
    throw new ApiError(res.status, problem)
  }
  return res.status === 204 ? (undefined as T) : res.json()
}

// One key per user action, reused if the request is retried
const key = crypto.randomUUID()
await api('/orders', { method: 'POST', headers: { 'Idempotency-Key': key }, body: JSON.stringify(order) })`,
      },
      {
        type: 'note',
        text: 'Agree on these before building screens: one problem+json error shape, meaningful status codes, one pagination envelope, allow-listed filter and sort parameters, and Idempotency-Key on any POST that creates something a user would hate to see twice.',
      },
    ],
  },

  // ───────────────────────── WebSockets vs SSE vs polling ─────────────────────────
  {
    slug: 'websockets-vs-sse-vs-polling',
    title: 'WebSockets vs Server-Sent Events vs polling for real-time UIs',
    seoTitle: 'WebSockets vs SSE vs Polling: Which to Use and When',
    description:
      'When to use polling, Server-Sent Events or WebSockets for real-time UIs: trade-offs, reconnection, scaling, and working React and FastAPI examples.',
    published: D,
    updated: D,
    tags: ['Real-time', 'WebSockets', 'React', 'FastAPI'],
    relatedCase: 'crm-kanban-board',
    draft: false,
    body: [
      {
        type: 'p',
        text: '“Make it real-time” is one of the vaguest requirements a frontend developer can get. A CRM Kanban board with real-time updates, which I’ve built, a notification badge and a collaborative editor all qualify, yet they need very different things from the network. The three usual tools — polling, Server-Sent Events and WebSockets — each fit a different shape of problem. Here’s how I tell them apart.',
      },
      { type: 'h2', id: 'questions-first', text: 'Three questions that decide it' },
      {
        type: 'ul',
        items: [
          'Direction: does only the server push, or does the client also send a steady stream of messages?',
          'Latency: is a few seconds of delay fine, or does a change need to appear almost instantly?',
          'Volume: how many clients stay connected at once, and how often does the data actually change?',
        ],
      },
      { type: 'h2', id: 'polling', text: 'Polling: boring, cacheable and often enough' },
      {
        type: 'p',
        text: 'Polling means asking the server for fresh data on an interval. It uses ordinary HTTP, so authentication, caching, load balancers and error handling all work as they already do. Its cost is wasted requests when nothing changed, and latency of up to one interval. For dashboards, job status and anything where a few seconds of staleness is acceptable, it’s usually the right first choice. TanStack Query makes it a one-liner and pauses it in background tabs by default.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `const { data } = useQuery({
  queryKey: ['job', jobId],
  queryFn: () => api<Job>(\`/api/jobs/\${jobId}\`),
  // poll every 5s until the job finishes, then stop
  refetchInterval: (query) => (query.state.data?.status === 'done' ? false : 5_000),
})`,
      },
      {
        type: 'p',
        text: 'Long polling — the server holds the request open until there’s news — reduces latency, but at that point Server-Sent Events usually do the same job more cleanly. Before abandoning plain polling, check whether the endpoint can be made cheap instead: a since parameter that returns only changes after a timestamp, or an ETag so unchanged responses come back as an empty 304, removes most of the waste that makes polling look expensive.',
      },
      { type: 'h2', id: 'server-sent-events', text: 'Server-Sent Events: one-way push over plain HTTP' },
      {
        type: 'p',
        text: 'SSE keeps one HTTP response open and streams text events down it with the text/event-stream content type. The browser’s EventSource API handles parsing and, importantly, reconnects automatically. If events carry an id, the browser sends the last one back in a Last-Event-ID header on reconnect, so the server can resume where it left off.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `import asyncio
import json

from fastapi import Request
from fastapi.responses import StreamingResponse


@app.get("/api/boards/{board_id}/events")
async def board_events(board_id: int, request: Request):
    async def stream():
        queue = await broker.subscribe(board_id)  # in-process queues or Redis pub/sub
        try:
            while not await request.is_disconnected():
                try:
                    event = await asyncio.wait_for(queue.get(), timeout=15)
                    yield f"id: {event.id}\\nevent: {event.type}\\ndata: {json.dumps(event.data)}\\n\\n"
                except asyncio.TimeoutError:
                    yield ": keep-alive\\n\\n"  # comment line keeps proxies from closing the stream
        finally:
            await broker.unsubscribe(board_id, queue)

    return StreamingResponse(stream(), media_type="text/event-stream")`,
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `useEffect(() => {
  const source = new EventSource(\`/api/boards/\${boardId}/events\`)

  source.addEventListener('card_moved', (e) => {
    const card: Card = JSON.parse(e.data)
    queryClient.setQueryData<Card[]>(['board', boardId], (cards = []) =>
      cards.map((c) => (c.id === card.id ? card : c)),
    )
  })

  // EventSource reconnects by itself; resync once the stream is back
  source.onopen = () => queryClient.invalidateQueries({ queryKey: ['board', boardId] })

  return () => source.close()
}, [boardId, queryClient])`,
      },
      {
        type: 'ul',
        items: [
          'Good fit: notifications, live feeds, progress updates, boards where users act through normal REST calls and only need to see others’ changes.',
          'EventSource can’t set custom headers, so authenticate with cookies (withCredentials for cross-origin) or a short-lived token in the URL.',
          'Over HTTP/1.1, browsers cap connections per origin at around six, and each open stream uses one; HTTP/2 multiplexes streams over one connection and removes most of that pain.',
          'Proxies that buffer responses will hold events back, so make sure streaming responses aren’t buffered on the way out.',
        ],
      },
      { type: 'h2', id: 'websockets', text: 'WebSockets: full duplex when you truly need it' },
      {
        type: 'p',
        text: 'A WebSocket upgrades an HTTP connection into a persistent two-way channel that carries text or binary messages with very little overhead. It’s the right tool when the client also sends frequently: chat, multiplayer cursors, collaborative editing, live trading-style interfaces. You pay for that flexibility. There’s no built-in reconnection, no automatic resume, and messages are just bytes, so you design your own protocol, heartbeats and auth handshake.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `export function connect(url: string, onMessage: (data: unknown) => void) {
  let ws: WebSocket
  let attempt = 0
  let stopped = false

  const open = () => {
    ws = new WebSocket(url)
    ws.onopen = () => { attempt = 0 }
    ws.onmessage = (e) => onMessage(JSON.parse(e.data))
    ws.onclose = () => {
      if (stopped) return
      // exponential backoff with jitter, capped at 30 seconds
      const delay = Math.min(30_000, 1_000 * 2 ** attempt++) + Math.random() * 1_000
      setTimeout(open, delay)
    }
  }

  open()
  return () => { stopped = true; ws.close() }
}`,
      },
      {
        type: 'p',
        text: 'Scaling is the other cost. Each socket is pinned to one server process, so a message produced on server A must reach clients connected to server B — typically through Redis pub/sub or a message broker. Load balancers and proxies must allow the upgrade and long-lived connections. None of this is hard, but it’s infrastructure that polling and, to a lesser degree, SSE let you skip.',
      },
      { type: 'h2', id: 'choosing', text: 'How I choose' },
      {
        type: 'note',
        text: 'Start with polling when seconds of delay are fine. Move to SSE when the server needs to push promptly and clients mostly read. Reach for WebSockets only when the client sends a steady stream too. Whatever you pick, treat the stream as a hint and refetch authoritative state after every reconnect — events sent while a client was offline are otherwise lost.',
      },
    ],
  },

  // ───────────────────────── Prisma performance ─────────────────────────
  {
    slug: 'prisma-performance-n-plus-one-select-include',
    title: 'Prisma performance: select vs include, the N+1 problem and indexes',
    seoTitle: 'Prisma include vs select: Fix N+1 Queries (With Examples)',
    description:
      'Prisma include vs select explained: when to use each, how to spot and fix N+1 queries, count relations with _count, log queries and add the right @@index.',
    published: D,
    updated: D,
    tags: ['Prisma', 'TypeScript', 'Next.js', 'Performance', 'SQL'],
    relatedCase: 'arobix-design-studio',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Prisma makes database access pleasant enough that it’s easy to forget there is SQL underneath. I built Arobix, a multi-tenant SaaS, on Next.js, Prisma and MySQL, and the performance lessons were the same ones every ORM teaches: know how many queries a page runs, fetch only the columns you render, and give the database indexes that match your filters. This article covers the three habits that matter most.',
      },
      { type: 'h2', id: 'see-the-queries', text: 'First, see the queries Prisma runs' },
      {
        type: 'p',
        text: 'You can’t fix what you can’t see. Prisma Client can log every query it sends, which is the fastest way to discover that a page you assumed was one query is actually forty.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? [{ emit: 'event', level: 'query' }] : ['error'],
})

prisma.$on('query', (e) => {
  console.log(\`\${e.duration}ms  \${e.query}\`)
})`,
      },
      {
        type: 'p',
        text: 'Load a page and count the lines. A list view that produces a burst of near-identical queries, each differing only by an id, is the signature of the N+1 problem.',
      },
      { type: 'h2', id: 'n-plus-one', text: 'The N+1 problem and how to fix it' },
      {
        type: 'p',
        text: 'N+1 happens when you fetch a list (one query) and then fetch something related for each item (N more). It hides easily in loops and in helper functions that look innocent on their own.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `// Bad: 1 query for projects + 1 query per project
const projects = await prisma.project.findMany({ where: { workspaceId } })
const rows = []
for (const project of projects) {
  const openTasks = await prisma.task.findMany({
    where: { projectId: project.id, status: 'OPEN' },
  })
  rows.push({ ...project, openTasks: openTasks.length })
}

// Good: a fixed number of queries, whatever the list size
const projectsWithCounts = await prisma.project.findMany({
  where: { workspaceId },
  select: {
    id: true,
    name: true,
    owner: { select: { id: true, name: true } },
    _count: { select: { tasks: { where: { status: 'OPEN' } } } },
  },
  orderBy: { updatedAt: 'desc' },
  take: 20,
})`,
      },
      {
        type: 'p',
        text: 'Nested select and include let Prisma load relations for the whole list at once instead of per item, and _count asks the database to count instead of shipping every task row to Node.js just to read .length. The filtered relation count shown here needs a reasonably recent Prisma version; check the docs for the one you run. When a nested query can’t express what you need, fetch the related rows in one findMany with where: { projectId: { in: ids } } and group them in memory — still two queries, not N+1.',
      },
      { type: 'h2', id: 'select-vs-include', text: 'select vs include' },
      {
        type: 'ul',
        items: [
          'include returns every scalar field of the model plus the relations you name. Convenient, but it pulls large text and JSON columns you may never render.',
          'select returns only the fields you list, including nested relation fields. It’s more typing, and the result type is narrowed to exactly what you selected.',
          'You can’t use select and include side by side at the same level; nest one inside the other when you need to.',
          'Newer Prisma versions also support omit, which is handy when you want everything except one heavy or sensitive column.',
        ],
      },
      {
        type: 'p',
        text: 'For list pages and API responses I default to select. The payload shrinks, sensitive columns such as password hashes can’t leak by accident, and the TypeScript type documents exactly what the UI depends on. include is fine for detail pages and scripts where you genuinely want the whole record.',
      },
      { type: 'h2', id: 'schema-indexes', text: 'Indexes in schema.prisma' },
      {
        type: 'p',
        text: 'Efficient queries still need indexes. Prisma doesn’t infer them from your queries; you declare them in the schema, and migrations create them.',
      },
      {
        type: 'code',
        lang: 'prisma',
        code: `model Task {
  id        String   @id @default(cuid())
  projectId String
  status    String
  title     String
  createdAt DateTime @default(now())
  project   Project  @relation(fields: [projectId], references: [id])

  // matches: where { projectId, status } orderBy { createdAt: 'desc' }
  @@index([projectId, status, createdAt(sort: Desc)])
}`,
      },
      {
        type: 'ul',
        items: [
          'Order composite index columns as equality filters first, then the sort column, so a filtered and sorted page reads one index range.',
          'MySQL’s InnoDB creates an index for each foreign key, but PostgreSQL doesn’t index the referencing column; add @@index on relation fields there yourself.',
          'With relationMode = "prisma", no foreign keys exist in the database at all, so every relation scalar needs an explicit @@index.',
          '@unique fields and @@unique combinations are indexed already; don’t duplicate them.',
        ],
      },
      { type: 'h2', id: 'other-wins', text: 'Smaller wins that add up' },
      {
        type: 'ul',
        items: [
          'Always paginate findMany with take; unbounded queries are fine in development and painful once real data arrives.',
          'Use createMany and updateMany for bulk writes instead of looping single calls.',
          'Group independent writes that must succeed together in prisma.$transaction([...]) rather than separate awaits.',
          'In Next.js, reuse one PrismaClient instance (a global singleton in development) so hot reloads don’t exhaust database connections.',
        ],
      },
      {
        type: 'note',
        text: 'Checklist: log queries in development, count them per page, replace per-item queries with nested select or a single IN query, prefer select on lists, use _count for counts, and add @@index entries that match your real where and orderBy clauses.',
      },
    ],
  },

  // ───────────────────────── Git workflow ─────────────────────────
  {
    slug: 'git-pull-request-workflow-small-teams',
    title: 'A Git and pull-request workflow that works for small teams',
    seoTitle: 'Git Branching and Pull Request Workflow for Small Teams',
    description:
      'A simple Git workflow for small teams: short-lived branches, clear commits, rebasing safely, small pull requests, a PR template and a protected main.',
    published: D,
    updated: D,
    tags: ['Git', 'Code Review', 'Workflow', 'GitHub'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Small teams don’t need an elaborate branching model. They need a few rules everyone follows, so that main is always releasable, pull requests are easy to review, and nobody loses an afternoon to a merge conflict. This is the workflow I find works best for teams of a handful of developers — close to trunk-based development, with pull requests as the single gate into main.',
      },
      { type: 'h2', id: 'short-lived-branches', text: 'Short-lived branches off main' },
      {
        type: 'p',
        text: 'Every change starts from an up-to-date main on its own branch, and that branch should live for days, not weeks. Long-running branches are where painful conflicts come from: the longer a branch lives, the more main moves underneath it. If a feature is too big to finish in a few days, split it, and hide incomplete work behind a feature flag rather than keeping it on a branch.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `git switch main
git pull --ff-only
git switch -c feat/order-filters     # type/short-description

# ...work, commit...
git push -u origin feat/order-filters`,
      },
      {
        type: 'p',
        text: 'A naming convention like feat/, fix/ and chore/ prefixes, optionally with a ticket number, makes branch lists readable and lets automation label pull requests. pull --ff-only refuses to create a surprise merge commit on your local main.',
      },
      { type: 'h2', id: 'commits', text: 'Commits that explain themselves' },
      {
        type: 'p',
        text: 'Commit messages are documentation for whoever runs git blame in six months. Write the subject in the imperative and keep it short, then use the body to say why the change was needed. Conventional Commits (feat:, fix:, refactor:) is a lightweight format that many teams adopt because it reads well and tools can generate changelogs from it.',
      },
      {
        type: 'code',
        lang: 'text',
        code: `fix(orders): keep filters when paging back

The filter state lived in component state and was reset when the
table remounted. Move it into the URL so back/forward restores it.`,
      },
      { type: 'h2', id: 'staying-current', text: 'Staying current: rebase, then force with lease' },
      {
        type: 'p',
        text: 'While a branch is open, main keeps moving. Rebasing your branch onto the latest main replays your commits on top of it, so the pull request shows only your changes and conflicts get resolved one commit at a time. Because rebasing rewrites your branch’s history, you have to force-push — and --force-with-lease is the safe version: it refuses to overwrite the remote branch if someone else pushed to it since you last fetched.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `git fetch origin
git rebase origin/main
# resolve conflicts, then: git add <files> && git rebase --continue
git push --force-with-lease

# Address review feedback as fixups, then fold them in before merging
git commit --fixup=<commit-sha>
git rebase -i --autosquash origin/main`,
      },
      {
        type: 'note',
        text: 'Only rewrite history on your own branches. Never rebase or force-push main or any branch other people build on.',
      },
      { type: 'h2', id: 'pull-requests', text: 'Small pull requests with a template' },
      {
        type: 'p',
        text: 'Review quality drops as pull request size grows. A focused change gets read carefully; a sprawling one gets skimmed and approved. Aim for one purpose per pull request, separate pure refactors from behaviour changes, and open a draft early when you want feedback on direction. A template removes the guesswork about what reviewers need to know.',
      },
      {
        type: 'code',
        lang: 'markdown',
        code: `<!-- .github/pull_request_template.md -->
## What
<!-- One or two sentences: what does this change do? -->

## Why
<!-- Link the ticket. What problem does it solve? -->

## How to test
1.
2.

## Screenshots
<!-- Before/after for UI changes -->

## Checklist
- [ ] Tests added or updated
- [ ] No unrelated changes
- [ ] Migrations / env changes called out above`,
      },
      { type: 'h2', id: 'reviews-and-main', text: 'Reviews, CI and a protected main' },
      {
        type: 'ul',
        items: [
          'Protect main: require a pull request, at least one approval and passing status checks before merging, and disable direct pushes.',
          'Let CI handle what machines check well — types, lint, tests, build — so human review can focus on behaviour, naming and design.',
          'Review promptly. A pull request waiting a day blocks its author and drifts from main; treating reviews as higher priority than starting new work keeps everything moving.',
          'Make comments actionable and label their weight: a blocking issue, a suggestion or a nit. Ask questions rather than issuing verdicts.',
          'Squash-merge if your branches contain noisy work-in-progress commits, so main gets one clean commit per pull request; delete branches after merging.',
        ],
      },
      {
        type: 'p',
        text: 'Keep the CI workflow fast and boring. If checks take long enough that people start merging without waiting, they stop protecting anything. Run the cheapest checks first, cache dependencies, and make the same commands work locally, so a failing check is something a developer can reproduce in seconds rather than a mystery that only happens on the CI runner.',
      },
      {
        type: 'code',
        lang: 'yaml',
        code: `# .github/workflows/ci.yml
name: CI
on:
  pull_request:
  push:
    branches: [main]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm run lint
      - run: npm test`,
      },
      { type: 'h2', id: 'workflow-summary', text: 'The whole workflow on one card' },
      {
        type: 'ul',
        items: [
          'Branch from a fresh main; keep branches small and short-lived.',
          'Write commit messages that say why, in a consistent format.',
          'Rebase onto origin/main and push with --force-with-lease — on your own branches only.',
          'One purpose per pull request, described with a template.',
          'Protected main, CI on every pull request, prompt reviews, squash-merge and delete the branch.',
        ],
      },
    ],
  },

  // ───────────────────────── Scrum Master lessons ─────────────────────────
  {
    slug: 'developer-scrum-master-sprint-lessons',
    title: 'Running sprints as a developer and Scrum Master: what I learned coordinating a 9-person team',
    seoTitle: 'Scrum Master Lessons from a Developer: Running Sprints',
    description:
      'Practical lessons from being a developer and Scrum Master for a 9-person team: focused standups, small stories, a written definition of done.',
    published: D,
    updated: D,
    tags: ['Agile', 'Scrum', 'Teamwork', 'Career'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'During my internship at Infosys I had two jobs at once. As an Application Developer Intern I built backends with Node.js, Express, MongoDB and SQL. As Scrum Master I coordinated a 9-member Agile team across four sprint milestones — running standups, organising code reviews and tracking delivery. Doing both taught me that process is only useful when it removes friction for the people writing code. These are the practices I took away and still use.',
      },
      { type: 'h2', id: 'standups-for-blockers', text: 'Keep standups about blockers, not status reports' },
      {
        type: 'p',
        text: 'With nine people, a standup where everyone recites what they did yesterday easily runs long and tells nobody anything they couldn’t read on the board. The useful part of a standup is surfacing problems early enough to fix them. A short, fixed format keeps it focused, and anything that turns into a discussion moves to a follow-up with only the people involved.',
      },
      {
        type: 'code',
        lang: 'text',
        code: `Standup — each person, under a minute
1. What did I finish since last standup? (only finished items)
2. What will I finish next?
3. What is blocking me, or about to?

Parking lot (after standup, only the people needed):
- <topic> — <who>`,
      },
      {
        type: 'p',
        text: 'Asking about “finished” rather than “worked on” matters. It nudges people towards small, completable pieces of work, and it makes a story that has been “in progress” for several days visible without anyone having to call it out.',
      },
      { type: 'h2', id: 'small-stories', text: 'Break work into stories that can actually finish' },
      {
        type: 'p',
        text: 'Most sprint trouble starts in planning, with stories that are too large or too vague. A story that spans an API, a database change and a UI, with fuzzy acceptance criteria, will drift across sprint boundaries. Splitting work into slices that one person can finish in a day or two, each with explicit acceptance criteria, makes progress visible and estimates far less dramatic.',
      },
      {
        type: 'code',
        lang: 'markdown',
        code: `### Story: Filter orders by status
As an operations user, I want to filter orders by status
so that I can find the orders that need action.

Acceptance criteria
- [ ] GET /orders accepts ?status=, validated against allowed values
- [ ] Invalid status returns 400 with a clear message
- [ ] Filter works together with existing pagination
- [ ] Unit tests cover valid, invalid and empty filters`,
      },
      { type: 'h2', id: 'definition-of-done', text: 'Write the definition of done down' },
      {
        type: 'p',
        text: '“Done” means different things to different people: code written, code merged, code deployed, code tested. When the team doesn’t share a definition, the sprint review is where you discover the gap. A short written checklist, agreed by the team and applied to every story, settles it once.',
      },
      {
        type: 'ul',
        items: [
          'Code reviewed and approved by at least one other developer.',
          'Tests written or updated, and passing.',
          'Merged to the main branch, with no known broken builds.',
          'Acceptance criteria checked by someone other than the author.',
          'Any API or configuration change documented for the rest of the team.',
        ],
      },
      { type: 'h2', id: 'reviews-in-the-flow', text: 'Treat code reviews as part of the flow' },
      {
        type: 'p',
        text: 'Code reviews were one of the things I coordinated, and the lesson was that an unreviewed pull request is unfinished work, just as much as unwritten code. When reviews wait, stories pile up near the end of the sprint and everything lands at once. The practice that helps is simple: before picking up something new, check whether a teammate’s work is waiting for review. Keeping pull requests small makes that cheap, and pairing up reviewers ahead of time means nobody has to wonder whose turn it is.',
      },
      { type: 'h2', id: 'tracking-delivery', text: 'Track delivery against milestones, visibly' },
      {
        type: 'p',
        text: 'Working towards sprint milestones, the most useful tracking is often the least sophisticated: a board everyone could see, with columns that matched the real workflow (to do, in progress, in review, done) and a quick look each day at what was at risk for the milestone. The point of tracking isn’t reporting upwards; it’s letting the team notice early that scope needs to change, while there’s still time to cut or re-plan instead of rushing.',
      },
      {
        type: 'ul',
        items: [
          'Limit work in progress: too many cards in “in progress” usually means too little is finishing.',
          'Watch the “in review” column as closely as “in progress”.',
          'Raise scope risks at standup the day you see them, not at the sprint review.',
          'Use retrospectives to change one concrete thing per sprint, and check next time whether it helped.',
        ],
      },
      { type: 'h2', id: 'developer-and-facilitator', text: 'Balancing coding with coordination' },
      {
        type: 'p',
        text: 'The hardest part of being both a developer and a Scrum Master is that both roles want the same hours. Facilitation work is interrupt-driven, while development needs long uninterrupted stretches. The practice I recommend is batching coordination — standups, review assignments and board updates at predictable times — and protecting blocks of focused time for your own development work. Being a developer also helps as a facilitator: you can tell when a blocker was technical and needed a pairing session rather than a status update.',
      },
      {
        type: 'note',
        text: 'If you’re stepping into a Scrum Master role as a developer: keep standups about blockers, split stories until they can finish in a day or two, write the definition of done down, treat reviews as work in progress, and make delivery risk visible early.',
      },
    ],
  },

  // ───────────────────────── AI coding tools ─────────────────────────
  {
    slug: 'ai-coding-tools-cursor-claude-workflow',
    title: 'Using AI coding tools like Cursor and Claude effectively as a software engineer',
    seoTitle: 'How to Use Cursor and Claude Effectively for Coding',
    description:
      'A practical workflow for AI coding tools like Cursor and Claude: give context, plan first, verify with tests, review every diff and know their limits.',
    published: D,
    updated: D,
    tags: ['AI', 'Developer tools', 'Productivity', 'Testing'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'I use Cursor and Claude every day to speed up development and debugging across React, Next.js, TypeScript and FastAPI work. They make me faster at the right tasks and can make things worse at the wrong ones. The difference isn’t the tool; it’s the workflow around it. This is the workflow that holds up for me: give the model real context, plan before generating, verify with tests, and review every line as if a colleague wrote it.',
      },
      { type: 'h2', id: 'where-they-help', text: 'Where AI tools genuinely help' },
      {
        type: 'ul',
        items: [
          'Boilerplate with a clear pattern: a new API route shaped like existing ones, a form, a typed client, a migration.',
          'Explaining unfamiliar code, libraries or error messages, especially when you paste the actual stack trace.',
          'Writing tests for behaviour you can describe precisely, and suggesting edge cases you might have missed.',
          'Mechanical refactors across many files, such as renaming, extracting a hook or updating call sites.',
          'A first draft of documentation, commit messages or a pull request description that you then edit.',
        ],
      },
      {
        type: 'p',
        text: 'They are weaker when the task depends on knowledge that isn’t in front of them: business rules nobody wrote down, how production data really looks, or why a strange piece of code exists. They can also be confidently wrong about APIs, especially newer versions of libraries. That’s not a reason to avoid them; it’s a reason to structure the work so mistakes surface quickly.',
      },
      { type: 'h2', id: 'give-context', text: 'Give the model the context a new teammate would need' },
      {
        type: 'p',
        text: 'Most bad AI output comes from missing context. Point the tool at the relevant files, an existing example to imitate, and the constraints that matter. Both tools let you keep standing instructions in the repository — Cursor reads project rules from .cursor/rules, and Claude Code reads a CLAUDE.md file — so conventions don’t need repeating in every prompt.',
      },
      {
        type: 'code',
        lang: 'markdown',
        code: `# CLAUDE.md (or a Cursor project rule)

## Stack
- Next.js App Router, TypeScript strict, Tailwind
- FastAPI + SQLAlchemy 2.0 async, PostgreSQL

## Conventions
- API errors use application/problem+json (see app/errors.py)
- New list endpoints must paginate; copy app/routes/products.py
- No new dependencies without asking

## Commands
- Type check: npx tsc --noEmit
- Tests: npm test / pytest`,
      },
      { type: 'h2', id: 'plan-then-generate', text: 'Ask for a plan before asking for code' },
      {
        type: 'p',
        text: 'For anything bigger than a small function, I ask for a plan first: which files change, what the approach is, what the risks are. Reading a ten-line plan takes a minute and catches wrong assumptions before they turn into a few hundred lines of plausible-looking code. Then I ask for the change in small steps, one reviewable diff at a time.',
      },
      {
        type: 'code',
        lang: 'text',
        code: `Context: @app/routes/products.py is our pattern for list endpoints
(cursor pagination, allow-listed sort fields, problem+json errors).

Task: add GET /orders with the same pattern, filterable by status
and customer_id.

Before writing code:
1. List the files you will create or change.
2. Describe the query and the index it needs.
3. Call out anything in the existing pattern that doesn't fit orders.
Don't write code until I confirm the plan.`,
      },
      { type: 'h2', id: 'verify-with-tests', text: 'Let tests do the verifying' },
      {
        type: 'p',
        text: 'Generated code that looks right is not the same as code that is right. Tests turn “looks right” into something checkable. Often I write or agree the test cases first — they are the clearest specification I can give — and then ask for an implementation that passes them. Running the type checker and the test suite after every step catches invented functions and wrong signatures immediately.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `import { describe, expect, it } from 'vitest'
import { parseSort } from './parse-sort'

describe('parseSort', () => {
  it('parses ascending and descending fields', () => {
    expect(parseSort('-created_at,name', ['created_at', 'name'])).toEqual([
      { field: 'created_at', dir: 'desc' },
      { field: 'name', dir: 'asc' },
    ])
  })

  it('rejects fields that are not allow-listed', () => {
    expect(() => parseSort('password', ['name'])).toThrow()
  })
})`,
      },
      { type: 'h2', id: 'review-every-diff', text: 'Review every diff as if a colleague wrote it' },
      {
        type: 'ul',
        items: [
          'Read every changed line. If you can’t explain it, don’t commit it.',
          'Check imports and API calls against the documentation for the version you actually use.',
          'Look for scope creep: unrelated reformatting, new dependencies, “helpful” changes you didn’t ask for.',
          'Pay extra attention to security-sensitive code — authentication, authorisation, input validation, SQL — where a plausible bug is expensive.',
          'Keep commits small so a bad suggestion is easy to revert.',
        ],
      },
      { type: 'h2', id: 'debugging-and-limits', text: 'Debugging with AI, and what not to hand over' },
      {
        type: 'p',
        text: 'For debugging, the best input is evidence: the exact error, the stack trace, the relevant code and what you already ruled out. Asking for hypotheses ranked by likelihood, then checking them yourself, works better than asking for a fix. A fix without a diagnosis tends to treat the symptom. And some things should stay with you: never paste secrets, credentials or customer data into a prompt, follow your company’s policy on which tools may see which code, and keep ownership of design decisions — the tool can draft options, but you’re the one who has to maintain the result.',
      },
      {
        type: 'note',
        text: 'The workflow in short: give real context (files, examples, a rules file), get a plan before code, work in small diffs, verify with types and tests after every step, review every line, and keep secrets and decisions with you.',
      },
    ],
  },
]
