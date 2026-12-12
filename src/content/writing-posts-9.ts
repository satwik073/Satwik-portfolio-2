/**
 * Ninth batch — backend, DevOps and interview prep: authentication, rate
 * limiting, Redis caching, background jobs, Docker Compose, Pydantic v2,
 * Git history and frontend system design interviews.
 */
import type { Post } from './writing'

const D = '2026-12-12'

export const BATCH_9: Post[] = [
  // ───────────────────────── JWT vs sessions ─────────────────────────
  {
    slug: 'jwt-vs-session-authentication',
    title: 'JWT vs session authentication: how each works and which to choose for a Next.js app',
    seoTitle: 'JWT vs Session Authentication: Which Should You Use?',
    description:
      'JWT vs session authentication: how each works, where to store tokens, why revocation is the real difference, and what to pick for a Next.js + API app.',
    published: D,
    updated: D,
    tags: ['Authentication', 'Security', 'FastAPI', 'Next.js'],
    draft: false,
    body: [
      {
        type: 'p',
        text: '“Should we use JWTs or sessions?” comes up on almost every new project, and the answer is usually framed as stateless versus stateful. That framing hides the parts that actually matter: where the credential lives in the browser, what happens when you need to log someone out right now, and how many services need to verify it. Here are both models, and a recommendation for a Next.js frontend with a separate API.',
      },
      { type: 'h2', id: 'how-sessions-work', text: 'How session authentication works' },
      {
        type: 'p',
        text: 'With sessions, the server creates a record after login and keeps it in a database or Redis. The browser receives only an opaque, random session id in a cookie. On every request the server reads the cookie, looks up the record, and either finds a valid session or rejects the request.',
      },
      {
        type: 'p',
        text: 'That lookup is cheap next to the rest of a typical request. The benefits are concrete: logging out deletes the record, “sign out of all devices” deletes every record for that user, and a changed role or a disabled account takes effect on the very next request.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `import secrets
from datetime import timedelta

from fastapi import FastAPI, HTTPException, Request, Response
from redis.asyncio import Redis

app = FastAPI()
redis = Redis.from_url("redis://localhost:6379/0", decode_responses=True)
SESSION_TTL = timedelta(days=7)


@app.post("/login")
async def login(response: Response) -> dict:
    user_id = "42"  # after verifying the password hash
    session_id = secrets.token_urlsafe(32)
    await redis.set(f"session:{session_id}", user_id, ex=SESSION_TTL)
    response.set_cookie(
        "sid",
        session_id,
        httponly=True,
        secure=True,
        samesite="lax",
        max_age=int(SESSION_TTL.total_seconds()),
    )
    return {"ok": True}


async def current_user_id(request: Request) -> str:
    session_id = request.cookies.get("sid")
    user_id = await redis.get(f"session:{session_id}") if session_id else None
    if not user_id:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return user_id`,
      },
      { type: 'h2', id: 'how-jwts-work', text: 'How JWT authentication works' },
      {
        type: 'p',
        text: 'A JSON Web Token is a signed set of claims: who the user is (sub), when the token expires (exp), and anything else you choose to include. The server signs it with a shared secret (HS256) or a private key (RS256, ES256) and hands it to the client. Any service holding the secret or the public key can verify the signature and trust the claims without a database lookup. Verification is local, which matters when several services or a gateway authenticate the same request.',
      },
      {
        type: 'p',
        text: 'A JWT is signed, not encrypted — anyone holding it can decode the payload, so keep secrets out of it. And always pin the accepted algorithms when decoding, so a token can’t choose its own verification method.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `from datetime import datetime, timedelta, timezone

import jwt  # PyJWT

SECRET = "load-from-settings-not-source-code"


def issue_access_token(user_id: str) -> str:
    now = datetime.now(timezone.utc)
    claims = {"sub": user_id, "iat": now, "exp": now + timedelta(minutes=15)}
    return jwt.encode(claims, SECRET, algorithm="HS256")


def verify_access_token(token: str) -> str:
    try:
        claims = jwt.decode(token, SECRET, algorithms=["HS256"])
    except jwt.InvalidTokenError as exc:  # also covers ExpiredSignatureError
        raise PermissionError("invalid token") from exc
    return claims["sub"]`,
      },
      { type: 'h2', id: 'storage', text: 'Where to store the credential: httpOnly cookies' },
      {
        type: 'p',
        text: 'This decision matters more than the token format. Anything in localStorage is readable by every script on the page, so one XSS bug can exfiltrate it. A cookie marked HttpOnly can’t be read by JavaScript at all; the browser simply attaches it to matching requests. Add Secure so it only travels over HTTPS, and SameSite=Lax so it isn’t sent on most cross-site requests.',
      },
      {
        type: 'p',
        text: 'A JWT can live in an httpOnly cookie just as easily as a session id can, and for browser clients that is the right default. Bearer tokens in an Authorization header fit mobile apps, CLIs and service-to-service calls, where there is no cookie jar. If you authenticate with cookies, keep CSRF in mind for state-changing requests: SameSite=Lax covers most cases, and a CSRF token or a strict check of the Origin header covers the rest.',
      },
      { type: 'h2', id: 'revocation', text: 'Revocation is the real difference' },
      {
        type: 'p',
        text: 'A session can be killed instantly by deleting it. A JWT stays valid until it expires, because nothing is consulted when it is verified. The standard mitigation is a short-lived access token, typically five to fifteen minutes, paired with a long-lived refresh token that is stored server-side, rotated on every use and revocable. Some teams also check a denylist of revoked token ids (jti).',
      },
      {
        type: 'p',
        text: 'Once you store refresh tokens and check a denylist, you have rebuilt a session store with extra moving parts. That doesn’t make JWTs wrong, but it does mean “stateless” is rarely the whole story for user-facing logins.',
      },
      { type: 'h2', id: 'nextjs-api', text: 'Choosing for a Next.js app with a separate API' },
      {
        type: 'p',
        text: 'For the common setup — a Next.js frontend and a FastAPI or Node.js API — server-side sessions in an httpOnly cookie are the simpler and safer default. Serve the frontend and API from the same site (app.example.com and api.example.com, or proxy /api through Next.js) so the cookie is first-party. Server components can read it with cookies() from next/headers and forward it to the API.',
      },
      {
        type: 'code',
        lang: 'tsx',
        code: `// app/orders/page.tsx — a server component
import { cookies } from 'next/headers'

export default async function OrdersPage() {
  const sid = (await cookies()).get('sid')?.value
  const res = await fetch(\`\${process.env.API_INTERNAL_URL}/orders\`, {
    headers: sid ? { cookie: \`sid=\${sid}\` } : {},
    cache: 'no-store',
  })
  if (res.status === 401) return <p>Please sign in.</p>

  const orders: { id: string }[] = await res.json()
  return (
    <ul>
      {orders.map((o) => (
        <li key={o.id}>{o.id}</li>
      ))}
    </ul>
  )
}`,
      },
      {
        type: 'p',
        text: 'Reach for JWTs when verification genuinely needs to be distributed: several independent services, a gateway that validates tokens before traffic reaches you, or an identity provider that already issues them. Even then, browsers should receive them through httpOnly cookies or a backend-for-frontend, never through JavaScript-readable storage.',
      },
      {
        type: 'ul',
        items: [
          'Sessions: an opaque id in a cookie, state on the server, instant revocation. The default for browser logins.',
          'JWTs: signed claims verified locally. Worth it when many services or a gateway must verify the same credential.',
          'Store either one in an HttpOnly, Secure, SameSite cookie — not in localStorage.',
          'If users get JWTs, keep access tokens short-lived and make refresh tokens rotating and revocable.',
          'Pin algorithms when decoding, keep secrets out of claims, and plan for CSRF on cookie-authenticated writes.',
        ],
      },
    ],
  },

  // ───────────────────────── FastAPI rate limiting ─────────────────────────
  {
    slug: 'fastapi-rate-limiting',
    title: 'FastAPI rate limiting with Redis: fixed window, sliding window and token bucket',
    seoTitle: 'FastAPI Rate Limiting with Redis: 3 Algorithms + Code',
    description:
      'FastAPI rate limiting with Redis: fixed window, sliding window and token bucket compared, a reusable dependency, and correct 429 + Retry-After responses.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Python', 'Security'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Rate limiting protects an API from abusive clients, runaway scripts and its own frontend’s retry bugs. In FastAPI the cleanest place for it is a dependency, so each route declares its own limit, and the right place for the counters is Redis, so every worker process and every instance shares them. The interesting decision is the algorithm. Each one answers “how many requests is too many?” a little differently, and the differences show up at window boundaries and under bursts.',
      },
      { type: 'h2', id: 'algorithms', text: 'Three algorithms and their trade-offs' },
      {
        type: 'ul',
        items: [
          'Fixed window: count requests per key in discrete windows, such as each calendar minute. One INCR per request, very cheap. The flaw is the boundary: a client can spend the full limit at 12:00:59 and again at 12:01:00, so up to twice the limit lands within a couple of seconds.',
          'Sliding window: count requests in the last N seconds, measured from now. The log variant stores one timestamp per request in a sorted set and is exact; the counter variant approximates by weighting the previous window’s count. Smooth and fair, slightly more work per request.',
          'Token bucket: each key has a bucket holding up to C tokens that refills at R tokens per second, and every request spends one. It allows short bursts up to C while enforcing an average of R, which matches real clients — a page load fires several requests at once, then goes quiet.',
        ],
      },
      {
        type: 'p',
        text: 'For a simple public API, fixed window is often good enough and the easiest to reason about. For login, OTP and password-reset endpoints, where bursts are exactly the attack, a sliding window is the safer choice. For general traffic from your own frontend, a token bucket gives the best experience because legitimate bursts pass.',
      },
      { type: 'h2', id: 'fixed-window', text: 'A fixed window limiter as a FastAPI dependency' },
      {
        type: 'code',
        lang: 'python',
        code: `import time

from fastapi import Depends, FastAPI, HTTPException, Request
from redis.asyncio import Redis

app = FastAPI()
redis = Redis.from_url("redis://localhost:6379/0", decode_responses=True)


def client_key(request: Request) -> str:
    user_id = getattr(request.state, "user_id", None)  # set by your auth dependency
    if user_id:
        return f"user:{user_id}"
    return f"ip:{request.client.host if request.client else 'unknown'}"


class FixedWindowLimit:
    def __init__(self, limit: int, window: int) -> None:
        self.limit = limit
        self.window = window

    async def __call__(self, request: Request) -> None:
        now = int(time.time())
        key = f"rl:fw:{request.url.path}:{client_key(request)}:{now // self.window}"
        async with redis.pipeline(transaction=True) as pipe:
            pipe.incr(key)
            pipe.expire(key, self.window)
            count, _ = await pipe.execute()
        if count > self.limit:
            retry_after = self.window - now % self.window
            raise HTTPException(
                status_code=429,
                detail="Too many requests",
                headers={"Retry-After": str(retry_after)},
            )


@app.get("/search", dependencies=[Depends(FixedWindowLimit(limit=30, window=60))])
async def search(q: str) -> dict:
    return {"q": q, "results": []}`,
      },
      {
        type: 'p',
        text: 'The pipeline sends INCR and EXPIRE together inside MULTI/EXEC, so a key never ends up without a TTL. Making the limiter a callable class lets each route declare its own numbers. Raising HTTPException with headers is all it takes to return a proper 429; FastAPI copies those headers onto the response.',
      },
      { type: 'h2', id: 'sliding-window', text: 'A sliding window log with a sorted set' },
      {
        type: 'code',
        lang: 'python',
        code: `import math
import time
import uuid


class SlidingWindowLimit:
    def __init__(self, limit: int, window: int) -> None:
        self.limit = limit
        self.window = window

    async def __call__(self, request: Request) -> None:
        key = f"rl:sw:{request.url.path}:{client_key(request)}"
        now = time.time()
        async with redis.pipeline(transaction=True) as pipe:
            pipe.zremrangebyscore(key, 0, now - self.window)
            pipe.zadd(key, {f"{now}:{uuid.uuid4().hex}": now})
            pipe.zcard(key)
            pipe.expire(key, self.window)
            _, _, count, _ = await pipe.execute()
        if count > self.limit:
            # A slot frees up once this entry leaves the window.
            idx = count - self.limit
            edge = await redis.zrange(key, idx, idx, withscores=True)
            oldest = edge[0][1] if edge else now
            retry_after = max(1, math.ceil(oldest + self.window - now))
            raise HTTPException(
                status_code=429,
                detail="Too many requests",
                headers={"Retry-After": str(retry_after)},
            )`,
      },
      {
        type: 'p',
        text: 'Each member gets a unique suffix so two requests in the same microsecond don’t collapse into one entry. Rejected requests are recorded too, which is deliberate: a client that ignores Retry-After and keeps hammering stays locked out. Memory grows with the limit per key, so this variant suits small limits on sensitive endpoints rather than thousands of requests per minute.',
      },
      { type: 'h2', id: 'token-bucket', text: 'A token bucket in a Lua script' },
      {
        type: 'p',
        text: 'A token bucket is read-modify-write: read the tokens and the last refill time, add the refill, spend one, write back. Doing that from Python races between workers, so it belongs in a Lua script, which Redis executes atomically. Reading the clock with TIME inside the script also avoids skew between app servers.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `TOKEN_BUCKET = redis.register_script("""
local key = KEYS[1]
local capacity = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local t = redis.call('TIME')
local now = tonumber(t[1]) + tonumber(t[2]) / 1000000
local state = redis.call('HMGET', key, 'tokens', 'ts')
local tokens = tonumber(state[1]) or capacity
local ts = tonumber(state[2]) or now
tokens = math.min(capacity, tokens + (now - ts) * rate)
local allowed = 0
if tokens >= 1 then
  tokens = tokens - 1
  allowed = 1
end
redis.call('HSET', key, 'tokens', tokens, 'ts', now)
redis.call('EXPIRE', key, math.ceil(capacity / rate) + 1)
return {allowed, tostring(tokens)}
""")


class TokenBucketLimit:
    def __init__(self, capacity: int, refill_per_sec: float) -> None:
        self.capacity = capacity
        self.rate = refill_per_sec

    async def __call__(self, request: Request) -> None:
        key = f"rl:tb:{client_key(request)}"
        allowed, tokens = await TOKEN_BUCKET(keys=[key], args=[self.capacity, self.rate])
        if not allowed:
            retry_after = max(1, math.ceil((1 - float(tokens)) / self.rate))
            raise HTTPException(
                status_code=429,
                detail="Too many requests",
                headers={"Retry-After": str(retry_after)},
            )`,
      },
      {
        type: 'p',
        text: 'The fractional token count is returned as a string because Redis truncates Lua numbers to integers in replies. register_script caches the script by SHA and falls back to loading it if Redis doesn’t know it yet.',
      },
      { type: 'h2', id: 'responses-and-keys', text: '429, Retry-After, and choosing the key' },
      {
        type: 'p',
        text: 'HTTP 429 Too Many Requests is the correct status, and Retry-After tells the client how many seconds to wait. Your own frontend should honour it: back off, show a calm message, and never retry in a tight loop. Some APIs also send headers describing the remaining quota; the IETF draft for those has changed shape over time, so if you add them, document exactly what you send.',
      },
      {
        type: 'p',
        text: 'Choose the key carefully. Behind a load balancer, request.client.host is the proxy’s address, so every user shares one bucket. Run Uvicorn with --proxy-headers and --forwarded-allow-ips set to your proxy’s addresses so the real client IP is used, and prefer a user id or API key for authenticated routes. Finally, decide what happens when Redis is unreachable: failing open keeps the API available, failing closed protects it. For most product APIs, failing open with an alert is the pragmatic default, with a coarser limit at the CDN or gateway as a backstop.',
      },
      {
        type: 'ul',
        items: [
          'Fixed window for simple quotas, sliding window for login and OTP endpoints, token bucket for bursty frontend traffic.',
          'Keep counters in Redis so all workers and instances share them; make updates atomic with MULTI/EXEC or Lua.',
          'Return 429 with Retry-After, and make your own clients respect it.',
          'Key by user or API key where possible, and configure proxy headers before trusting client IPs.',
        ],
      },
    ],
  },

  // ───────────────────────── Redis caching in FastAPI ─────────────────────────
  {
    slug: 'redis-caching-fastapi',
    title: 'Redis caching in FastAPI: cache-aside, TTLs, invalidation and stampede protection',
    seoTitle: 'Redis Caching in FastAPI: Cache-Aside Pattern Guide',
    description:
      'Redis caching in FastAPI with redis-py asyncio: the cache-aside pattern, choosing TTLs, invalidating on writes, and protecting against cache stampedes.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Python', 'Caching'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A Redis cache in front of a FastAPI service can take a lot of load off the database, but only if it is designed around three questions: what to cache, how long a stale value is acceptable, and what happens when a hot key expires. This guide uses redis-py’s asyncio client (redis.asyncio, version 5 and later) and the cache-aside pattern, which is the right default for most read-heavy endpoints.',
      },
      { type: 'h2', id: 'what-to-cache', text: 'What is worth caching' },
      {
        type: 'p',
        text: 'Good candidates are read far more often than they change, are expensive to compute, and are the same for many users: product details, category trees, configuration, aggregated counts. Poor candidates are per-user data that changes constantly, like a cart, or anything where a stale read causes real harm, like stock levels at checkout or permissions. Measure first. If the query behind an endpoint is slow because it is missing an index, fix the index; a cache hides the problem until the first cold start.',
      },
      { type: 'h2', id: 'client-setup', text: 'One client per process, created in lifespan' },
      {
        type: 'code',
        lang: 'python',
        code: `from contextlib import asynccontextmanager
from typing import Annotated

from fastapi import Depends, FastAPI, Request
from redis.asyncio import Redis


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.redis = Redis.from_url(
        "redis://localhost:6379/0",
        decode_responses=True,
        socket_timeout=0.5,  # a slow cache must not become a slow API
    )
    yield
    await app.state.redis.aclose()


app = FastAPI(lifespan=lifespan)


def get_redis(request: Request) -> Redis:
    return request.app.state.redis


RedisDep = Annotated[Redis, Depends(get_redis)]`,
      },
      {
        type: 'p',
        text: 'The client owns a connection pool, so create it once per process and share it; creating one per request defeats the pool. A short socket timeout matters: the cache is an optimisation, and a Redis hiccup should degrade to a database read, not a request that hangs for seconds. In redis-py 5, aclose() is the method for closing the async client.',
      },
      { type: 'h2', id: 'cache-aside', text: 'The cache-aside pattern' },
      {
        type: 'p',
        text: 'Cache-aside means the application is in charge: read from Redis; on a miss, load from the database, write the result to Redis with a TTL, and return it. The cache never talks to the database itself, which keeps the logic visible and easy to bypass when needed.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `import json
import random

from redis.exceptions import RedisError
from sqlalchemy.ext.asyncio import AsyncSession

from app.models import Product        # SQLAlchemy model
from app.schemas import ProductOut    # Pydantic model with from_attributes=True

PRODUCT_TTL = 300  # seconds


def product_key(product_id: int) -> str:
    return f"product:v1:{product_id}"


async def get_product(redis: Redis, session: AsyncSession, product_id: int) -> dict | None:
    key = product_key(product_id)
    try:
        if (cached := await redis.get(key)) is not None:
            return json.loads(cached)
    except RedisError:
        pass  # fall through to the database

    product = await session.get(Product, product_id)
    if product is None:
        return None
    data = ProductOut.model_validate(product).model_dump(mode="json")
    try:
        ttl = PRODUCT_TTL + random.randint(0, 60)  # jitter spreads expiries
        await redis.set(key, json.dumps(data), ex=ttl)
    except RedisError:
        pass
    return data`,
      },
      {
        type: 'p',
        text: 'Cache the serialised response shape, not ORM objects: model_dump(mode="json") turns dates and decimals into JSON-safe values, and the cached payload is exactly what the endpoint returns. The v1 segment in the key is a cheap escape hatch — when the shape changes, bump it and old entries simply age out.',
      },
      { type: 'h2', id: 'ttls-and-invalidation', text: 'Choosing TTLs and invalidating on writes' },
      {
        type: 'p',
        text: 'A TTL is a statement about acceptable staleness. Ask the product question directly: if a price changes, how long may an old value be shown? Seconds for prices and availability, minutes for descriptions, hours for rarely edited reference data. Add a little random jitter so keys written together don’t all expire together.',
      },
      {
        type: 'p',
        text: 'TTLs bound staleness; explicit invalidation removes most of it. After a write commits, delete the affected keys so the next read repopulates them. Delete rather than overwrite: writing the new value from the write path can race with a concurrent read that is about to store an older one. Delete after the commit, never before, or a reader can repopulate the cache from the old row in between. For lists and search results that depend on many rows, precise invalidation gets hard quickly; a version counter per tenant or collection, included in the key and incremented on any write, invalidates everything under it in one INCR.',
      },
      { type: 'h2', id: 'stampede', text: 'Protecting against a cache stampede' },
      {
        type: 'p',
        text: 'When a hot key expires, every concurrent request misses at once and runs the same expensive query. That stampede can take down the database the cache was protecting. Jittered TTLs help with keys expiring together; for a single hot key, let one request rebuild while the others wait briefly.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `import asyncio
from collections.abc import Awaitable, Callable


async def get_or_rebuild(
    redis: Redis, key: str, ttl: int, load: Callable[[], Awaitable[str]]
) -> str:
    if (cached := await redis.get(key)) is not None:
        return cached

    lock = redis.lock(f"lock:{key}", timeout=10, blocking=False)
    if await lock.acquire():
        try:
            value = await load()
            await redis.set(key, value, ex=ttl)
            return value
        finally:
            await lock.release()

    for _ in range(20):  # another request is rebuilding; poll briefly
        await asyncio.sleep(0.05)
        if (cached := await redis.get(key)) is not None:
            return cached
    return await load()  # give up waiting rather than fail the request`,
      },
      {
        type: 'p',
        text: 'redis-py’s Lock stores a unique token and only releases a lock it still owns, so a slow rebuild that outlives the timeout can’t delete someone else’s lock. The final fallback keeps requests working if the rebuilding request dies. Another option for very hot keys is early refresh: store the value with a soft expiry inside the payload and rebuild in the background slightly before the hard TTL.',
      },
      {
        type: 'ul',
        items: [
          'Cache read-heavy, shared, expensive data; fix slow queries before caching them.',
          'Create one redis.asyncio client per process in lifespan, with short timeouts, and treat Redis errors as misses.',
          'Use cache-aside, cache the serialised response, and version your keys.',
          'Pick TTLs from acceptable staleness, add jitter, and delete keys after writes commit.',
          'Guard hot keys against stampedes with a lock or early refresh.',
        ],
      },
    ],
  },

  // ───────────────────────── BackgroundTasks vs Celery ─────────────────────────
  {
    slug: 'fastapi-background-tasks-vs-celery',
    title: 'FastAPI BackgroundTasks vs Celery (and ARQ): choosing a background job strategy',
    seoTitle: 'FastAPI BackgroundTasks vs Celery: When to Use Each',
    description:
      'FastAPI BackgroundTasks vs Celery and ARQ: what each actually does, when in-process tasks are enough, and how to design retries and idempotent jobs.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Python', 'DevOps'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Sooner or later an endpoint needs to do something the user shouldn’t wait for: send an email, generate a PDF, sync a catalog with a third party. FastAPI ships BackgroundTasks, and the Python ecosystem has full task queues such as Celery and ARQ. They solve different problems, and picking the wrong one tends to show up as lost work after a deploy or as a heavy queue for a job that never needed one.',
      },
      { type: 'h2', id: 'what-backgroundtasks-does', text: 'What BackgroundTasks actually does' },
      {
        type: 'p',
        text: 'BackgroundTasks runs functions in the same process, after the response has been sent. Async functions run on the event loop; plain def functions run in the threadpool. There is no broker, no persistence and no retry. If the process restarts during a deploy, crashes, or is scaled down, any task that hasn’t finished is simply gone.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `from fastapi import BackgroundTasks, FastAPI
from pydantic import BaseModel, EmailStr

app = FastAPI()


class SignupIn(BaseModel):
    email: EmailStr


async def send_welcome_email(email: str) -> None:
    ...  # async def: runs on the event loop after the response


def write_audit_log(user_id: int, action: str) -> None:
    ...  # plain def: runs in the threadpool


@app.post("/signup", status_code=201)
async def signup(body: SignupIn, background_tasks: BackgroundTasks) -> dict:
    user_id = 1  # create the user and commit first
    background_tasks.add_task(send_welcome_email, body.email)
    background_tasks.add_task(write_audit_log, user_id, "signup")
    return {"id": user_id}`,
      },
      {
        type: 'p',
        text: 'One trap: since FastAPI 0.106, dependencies with yield finish before background tasks run, so a database session from a dependency is already closed by the time the task executes. Pass ids, not sessions or ORM objects, and open a fresh session inside the task. Also keep CPU-heavy work out of async tasks; it blocks the event loop that is serving other requests.',
      },
      { type: 'h2', id: 'when-in-process-is-enough', text: 'When in-process tasks are enough' },
      {
        type: 'p',
        text: 'BackgroundTasks fits work that is short, best-effort and cheap to lose: a notification email where a missed one is acceptable, a cache warm-up, an analytics ping, an audit line that is also captured elsewhere. A good test is to ask what happens if the task silently never runs. If the answer is “nothing important”, BackgroundTasks is the simplest correct tool. If the answer involves a customer, money or a support ticket, the work needs a durable queue.',
      },
      { type: 'h2', id: 'task-queues', text: 'Celery and ARQ: durable task queues' },
      {
        type: 'p',
        text: 'A task queue persists the job in a broker (Redis or RabbitMQ), and separate worker processes pick it up. Jobs survive API restarts, can be retried with backoff, scheduled, rate limited and monitored, and workers scale independently of the web tier. Celery is the mature, feature-rich option; its tasks are synchronous functions, which is fine because they run in their own processes. ARQ is a small asyncio-native queue on Redis that fits naturally with async code; it is lighter and has fewer features, so check its recent releases and issue activity before adopting it.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `# worker.py — run with: celery -A worker worker --loglevel=info
import httpx
from celery import Celery

celery_app = Celery("app", broker="redis://localhost:6379/0")
celery_app.conf.update(
    task_acks_late=True,             # ack after the task finishes, not before
    task_reject_on_worker_lost=True, # requeue if the worker process dies
    worker_prefetch_multiplier=1,
)


@celery_app.task(
    autoretry_for=(httpx.HTTPError,),
    retry_backoff=True,      # 1s, 2s, 4s, ... between attempts
    retry_backoff_max=600,
    retry_jitter=True,
    retry_kwargs={"max_retries": 5},
)
def generate_invoice(order_id: int) -> None:
    ...  # load the order by id, render, upload, mark as done


# In a FastAPI route:
#     generate_invoice.delay(order.id)`,
      },
      {
        type: 'code',
        lang: 'python',
        code: `# jobs.py — run with: arq jobs.WorkerSettings
from arq import Retry
from arq.connections import RedisSettings


async def sync_catalog(ctx: dict, tenant_id: int) -> None:
    try:
        ...  # call the external API
    except TimeoutError:
        raise Retry(defer=ctx["job_try"] * 10)  # back off 10s, 20s, ...


class WorkerSettings:
    functions = [sync_catalog]
    redis_settings = RedisSettings(host="localhost")
    max_tries = 5


# In FastAPI, with app.state.arq = await arq.create_pool(RedisSettings(...)) in lifespan:
#     job = await request.app.state.arq.enqueue_job(
#         "sync_catalog", tenant_id, _job_id=f"sync_catalog:{tenant_id}"
#     )
#     # job is None if a job with that id is already queued or running`,
      },
      { type: 'h2', id: 'retries-and-idempotency', text: 'Retries require idempotency' },
      {
        type: 'p',
        text: 'Durable queues deliver at least once. With late acknowledgement, a worker that crashes after sending the email but before acking will see the job again. Retries make the same thing happen on purpose. So every task must be safe to run twice. Pass ids rather than payloads, and reload current state at the start. Record completion in the database and check it first (“invoice already generated for order 42? skip”), ideally guarded by a unique constraint so two concurrent runs can’t both succeed. When calling external APIs that support idempotency keys, derive the key from the job, such as the order id, so a retried call is recognised as the same request.',
      },
      {
        type: 'p',
        text: 'Retry only errors that can plausibly succeed later — timeouts, 429s, 5xx responses — and fail fast on validation errors. Cap attempts, use exponential backoff with jitter, and send exhausted jobs somewhere visible, whether that is a failed-jobs table, an alert or a dead-letter queue. With Celery on a Redis broker, also check the visibility timeout: a late-acked task running longer than it can be redelivered to another worker.',
      },
      { type: 'h2', id: 'decision', text: 'A simple decision rule' },
      {
        type: 'ul',
        items: [
          'Short, best-effort, fine to lose: BackgroundTasks.',
          'Must not be lost, needs retries, takes more than a few seconds or needs separate scaling: a task queue.',
          'Mostly async code and a small team: ARQ is lighter; Celery if you need its scheduling, routing and tooling.',
          'Whatever you choose: pass ids, make tasks idempotent, retry only transient errors, and surface failures.',
        ],
      },
    ],
  },

  // ───────────────────────── Docker Compose ─────────────────────────
  {
    slug: 'docker-compose-fastapi-postgres-nextjs',
    title: 'Docker Compose for Next.js, FastAPI and PostgreSQL: a working multi-service setup',
    seoTitle: 'Docker Compose for Next.js, FastAPI and PostgreSQL',
    description:
      'Docker Compose for Next.js, FastAPI and Postgres: one compose.yaml with healthchecks, depends_on conditions, env files, volumes and networking.',
    published: D,
    updated: D,
    tags: ['Docker', 'DevOps', 'FastAPI', 'Next.js'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'A Next.js frontend, a FastAPI backend and PostgreSQL is a common stack, and Docker Compose is the easiest way to run all three with one command. The parts that cause trouble are not the services themselves but the edges between them: start-up order, migrations, environment variables that mean different things in the browser and on the server, and data that disappears when it shouldn’t. This setup uses the Compose Specification as implemented by Docker Compose v2, so there is no version key and the command is docker compose.',
      },
      { type: 'h2', id: 'layout', text: 'Project layout' },
      {
        type: 'p',
        text: 'Keep each service in its own folder with its own Dockerfile, and put compose.yaml at the root: web/ for Next.js, api/ for FastAPI, plus a root .env that holds values Compose interpolates, such as the database password. Commit a .env.example and keep the real .env out of Git. The Next.js image should use output: \'standalone\' for a small production image; the FastAPI image can be a plain slim Python image.',
      },
      { type: 'h2', id: 'compose-file', text: 'The compose file' },
      {
        type: 'code',
        lang: 'yaml',
        code: `# compose.yaml
services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?set POSTGRES_PASSWORD in .env}
      POSTGRES_DB: app
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 3s
      retries: 10

  migrate:
    build: ./api
    command: ["alembic", "upgrade", "head"]
    environment:
      DATABASE_URL: postgresql+asyncpg://app:\${POSTGRES_PASSWORD}@db:5432/app
    depends_on:
      db:
        condition: service_healthy

  api:
    build: ./api
    env_file: ./api/.env
    environment:
      DATABASE_URL: postgresql+asyncpg://app:\${POSTGRES_PASSWORD}@db:5432/app
    ports:
      - "8000:8000"
    depends_on:
      migrate:
        condition: service_completed_successfully
    healthcheck:
      test: ["CMD", "python", "-c", "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"]
      interval: 10s
      timeout: 3s
      retries: 5
      start_period: 10s

  web:
    build:
      context: ./web
      args:
        NEXT_PUBLIC_API_URL: http://localhost:8000
    environment:
      API_INTERNAL_URL: http://api:8000
    ports:
      - "3000:3000"
    depends_on:
      api:
        condition: service_healthy

volumes:
  pgdata:`,
      },
      { type: 'h2', id: 'healthchecks', text: 'Healthchecks and start-up order' },
      {
        type: 'p',
        text: 'Plain depends_on only waits for a container to start, not for the process inside it to be ready. PostgreSQL takes a few seconds to accept connections, and an API that connects at start-up will crash-loop in the meantime. Healthchecks fix this: pg_isready reports when Postgres accepts connections, and condition: service_healthy makes dependants wait for it.',
      },
      {
        type: 'p',
        text: 'Migrations run as a one-off migrate service built from the API image. It waits for a healthy database, runs alembic upgrade head and exits; the API waits for service_completed_successfully, so it never starts against an old schema, and running migrations once avoids several API replicas racing to apply them. The API healthcheck uses Python’s standard library because slim images don’t ship curl; it expects a cheap /health route that returns 200. Keep that route shallow — checking the database there makes one slow query mark the whole API unhealthy.',
      },
      {
        type: 'code',
        lang: 'dockerfile',
        code: `# api/Dockerfile
FROM python:3.13-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .

RUN useradd --create-home appuser
USER appuser
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]`,
      },
      { type: 'h2', id: 'env-and-networking', text: 'Environment variables and service networking' },
      {
        type: 'p',
        text: 'Compose puts every service on a shared network where each service name is a hostname. Inside the network the API reaches Postgres at db:5432 and Next.js reaches the API at api:8000. The browser is outside that network, so it must use a published port such as localhost:8000 in development or your real domain in production. That is why the web service has two URLs: API_INTERNAL_URL for server components and route handlers, and NEXT_PUBLIC_API_URL for client-side code.',
      },
      {
        type: 'p',
        text: 'NEXT_PUBLIC_ variables are inlined into the JavaScript bundle at build time, so setting one under environment at runtime does nothing for client code. Pass it as a build arg and declare it with ARG in the Next.js Dockerfile before next build. Server-only variables are read at runtime and belong under environment or env_file. There are two kinds of “env” here: the root .env is used by Compose for ${VAR} interpolation in compose.yaml, while env_file injects variables into a container. The :? syntax makes Compose stop with a clear error when a required value is missing, instead of starting Postgres with an empty password.',
      },
      { type: 'h2', id: 'volumes-and-dev', text: 'Volumes, data and a development loop' },
      {
        type: 'p',
        text: 'The named volume pgdata keeps the database across docker compose down and image rebuilds; only down -v deletes it. Note that the official postgres:18 image changed its data directory layout and expects the volume mounted at /var/lib/postgresql instead, so check the image documentation when upgrading major versions. For development, a compose.override.yaml is merged automatically and is a good place for reload and file syncing, keeping compose.yaml close to production.',
      },
      {
        type: 'code',
        lang: 'yaml',
        code: `# compose.override.yaml — merged automatically by docker compose up
services:
  api:
    command: ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
    develop:
      watch:
        - action: sync
          path: ./api/app
          target: /app/app
        - action: rebuild
          path: ./api/requirements.txt

# Everyday commands:
#   docker compose up --build -d     start everything
#   docker compose watch             sync code changes into running containers
#   docker compose ps                shows (healthy) once checks pass
#   docker compose logs -f api
#   docker compose exec db psql -U app -d app
#   docker compose down              stop; keeps the pgdata volume
#   docker compose down -v           stop and delete the database volume`,
      },
      {
        type: 'ul',
        items: [
          'No version key; use docker compose (v2) and compose.yaml.',
          'Healthchecks plus depends_on conditions, not sleeps, control start-up order.',
          'Run migrations once in a dedicated service that the API waits for.',
          'Service names are hostnames inside the network; the browser needs a published port or real domain.',
          'NEXT_PUBLIC_ values are build-time; pass them as build args.',
          'Named volumes keep data; down -v deletes it.',
        ],
      },
    ],
  },

  // ───────────────────────── Pydantic v2 ─────────────────────────
  {
    slug: 'pydantic-v2-validation-fastapi',
    title: 'Pydantic v2 validation in FastAPI: Field, field_validator, model_validator and ConfigDict',
    seoTitle: 'Pydantic v2 Validation in FastAPI: Validators Guide',
    description:
      'Pydantic v2 validation in FastAPI: Field constraints, field_validator, model_validator, ConfigDict, and the v1 to v2 changes that break code on upgrade.',
    published: D,
    updated: D,
    tags: ['FastAPI', 'Python'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'FastAPI validates every request body, query parameter and response through Pydantic, so knowing Pydantic v2 well is most of knowing how to validate input in FastAPI. Version 2 rewrote the core in Rust and renamed most of the validation API. Code and tutorials written for v1 still circulate widely, which is why upgrade errors and deprecation warnings are so common. This guide covers the v2 tools in the order you reach for them, then lists the changes that matter when migrating.',
      },
      { type: 'h2', id: 'field-constraints', text: 'Start with types and Field constraints' },
      {
        type: 'p',
        text: 'Most validation needs no custom code. Precise types do a lot on their own — date, Decimal, EmailStr, Literal["draft", "active"], a nested model — and Field adds declarative constraints: lengths, numeric bounds, regex patterns, decimal precision. Declarative constraints are faster than Python validators because they run in the Rust core, and they appear in the generated OpenAPI schema, so frontend developers and generated clients see them too.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `from decimal import Decimal
from typing import Annotated

from pydantic import BaseModel, Field


class OrderLine(BaseModel):
    sku: Annotated[str, Field(min_length=3, max_length=40, pattern=r"^[A-Z0-9-]+$")]
    quantity: Annotated[int, Field(gt=0, le=10_000)]
    unit_price: Annotated[Decimal, Field(ge=0, max_digits=12, decimal_places=2)]`,
      },
      {
        type: 'p',
        text: 'The Annotated form keeps the type and its constraints together and makes constraints reusable: define Sku = Annotated[str, Field(...)] once and use it in every model. EmailStr needs the email-validator package, which fastapi[standard] already installs.',
      },
      { type: 'h2', id: 'field-validator', text: 'field_validator for single-field rules' },
      {
        type: 'p',
        text: 'When a rule can’t be expressed as a constraint, use field_validator. It is a classmethod that receives the value and returns the value to store, or raises ValueError. The mode controls when it runs: "after" (the default) runs once Pydantic has parsed the value into the declared type, so you work with a real str or date; "before" runs on raw input, which is the place to normalise sloppy data such as empty strings from HTML forms.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `from datetime import date

from pydantic import ConfigDict, EmailStr, field_validator, model_validator


class OrderIn(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True, extra="forbid")

    customer_email: EmailStr
    po_number: str | None = None
    lines: Annotated[list[OrderLine], Field(min_length=1)]
    requested_date: date
    ship_by: date | None = None

    @field_validator("po_number", mode="before")
    @classmethod
    def blank_to_none(cls, value: object) -> object:
        if isinstance(value, str) and not value.strip():
            return None
        return value

    @field_validator("customer_email")
    @classmethod
    def lowercase_email(cls, value: str) -> str:
        return value.lower()

    @model_validator(mode="after")
    def check_dates_and_skus(self) -> "OrderIn":
        if self.ship_by and self.ship_by < self.requested_date:
            raise ValueError("ship_by must be on or after requested_date")
        skus = [line.sku for line in self.lines]
        if len(skus) != len(set(skus)):
            raise ValueError("each SKU may appear only once")
        return self`,
      },
      { type: 'h2', id: 'model-validator', text: 'model_validator for rules across fields' },
      {
        type: 'p',
        text: 'Rules that involve several fields belong in model_validator. In "after" mode it is an instance method that receives the fully validated model, so every field is already the right type; check what you need and return self. In "before" mode it is a classmethod that receives the raw input, usually a dict, which is useful for reshaping legacy payloads before field validation. Raise ValueError or AssertionError and Pydantic turns it into a validation error. Don’t raise HTTPException inside validators; keep models independent of the web layer and let FastAPI translate errors.',
      },
      { type: 'h2', id: 'configdict', text: 'ConfigDict and using models in FastAPI' },
      {
        type: 'p',
        text: 'Model configuration moved from an inner class Config to model_config = ConfigDict(...). The options worth knowing: extra="forbid" rejects unknown fields, which catches typos in client payloads; str_strip_whitespace trims strings; from_attributes=True lets a model read from ORM objects, replacing v1’s orm_mode; frozen=True makes instances immutable and hashable.',
      },
      {
        type: 'code',
        lang: 'python',
        code: `class OrderOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    customer_email: str
    total: Decimal


class OrderPatch(BaseModel):
    po_number: str | None = None
    ship_by: date | None = None


@app.post("/orders", response_model=OrderOut, status_code=201)
async def create_order(order: OrderIn, session: SessionDep) -> Order:
    total = sum((line.quantity * line.unit_price for line in order.lines), Decimal(0))
    row = Order(customer_email=order.customer_email, total=total)
    session.add(row)
    await session.commit()
    return row  # serialised through OrderOut via from_attributes


@app.patch("/orders/{order_id}", response_model=OrderOut)
async def patch_order(order_id: int, patch: OrderPatch, session: SessionDep) -> Order:
    row = await session.get(Order, order_id)
    if row is None:
        raise HTTPException(status_code=404, detail="Order not found")
    for field, value in patch.model_dump(exclude_unset=True).items():
        setattr(row, field, value)
    await session.commit()
    return row`,
      },
      {
        type: 'p',
        text: 'exclude_unset=True is what makes PATCH correct: it distinguishes a field the client omitted from one explicitly set to null. Separate input and output models are worth the duplication, because they stop clients from setting server-owned fields such as id or total. Validation failures become a 422 response listing each error with its location, message and type, which a frontend can map onto form fields.',
      },
      { type: 'h2', id: 'v1-to-v2', text: 'v1 to v2: the changes that break upgrades' },
      {
        type: 'ul',
        items: [
          '@validator becomes @field_validator (add @classmethod); @root_validator becomes @model_validator with an explicit mode.',
          'class Config becomes model_config = ConfigDict(...); orm_mode becomes from_attributes.',
          '.dict() and .json() become model_dump() and model_dump_json(); parse_obj and parse_raw become model_validate and model_validate_json; from_orm becomes model_validate(obj) with from_attributes.',
          'Field(regex=...) becomes pattern=...; min_items and max_items become min_length and max_length.',
          'Optional[X] no longer implies a default of None: a field is required unless it has a default, so write X | None = None.',
          'Stricter coercion: an int is no longer silently converted to a str field. Use strict mode or explicit types where it matters.',
          'Settings moved to the separate pydantic-settings package (BaseSettings).',
        ],
      },
      {
        type: 'note',
        text: 'Order of preference: precise types, then Field constraints, then field_validator, then model_validator. Keep separate input and output models, forbid extra fields on input, and use model_dump(exclude_unset=True) for PATCH.',
      },
    ],
  },

  // ───────────────────────── Git rebase vs merge ─────────────────────────
  {
    slug: 'git-rebase-vs-merge',
    title: 'Git rebase vs merge: what each does, interactive rebase, and what teams should use',
    seoTitle: 'Git Rebase vs Merge: Differences and When to Use Each',
    description:
      'Git rebase vs merge explained: what each does to history, interactive rebase for cleaning commits, the golden rule, and a workflow for teams.',
    published: D,
    updated: D,
    tags: ['Git', 'DevOps'],
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Merge and rebase both answer the same question — how do I combine the work on two branches? — but they leave very different history behind. Most arguments about them are really about history: whether it should record exactly what happened or tell a clean story of what changed. Both are legitimate, and a team can use each where it fits once the mechanics are clear.',
      },
      { type: 'h2', id: 'merge', text: 'What git merge does' },
      {
        type: 'p',
        text: 'Merging joins two lines of history. If main has moved on since you branched, git merge creates a merge commit with two parents: the tip of your branch and the tip of the branch you merged in. Nothing existing is rewritten; every commit keeps its hash, and the graph shows exactly when the branches diverged and joined. If your branch hasn’t diverged, Git fast-forwards instead and simply moves the pointer, unless you pass --no-ff.',
      },
      {
        type: 'p',
        text: 'The strength of merge is safety: it never changes commits other people may already have. The cost is noise. Merging main into a long-lived feature branch every day produces a tangle of merge commits, and git log becomes harder to read and to bisect.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `# Before:  main:    A - B - C
#           feature: A - B - D - E

# Merge main into feature: adds merge commit M with parents E and C
git switch feature
git merge main
# feature: A - B - C - D - E - M   (graph keeps both lines)

# Rebase feature onto main: replays D and E as new commits D' and E'
git switch feature
git fetch origin
git rebase origin/main
# feature: A - B - C - D' - E'   (linear; D' and E' have new hashes)
git push --force-with-lease`,
      },
      { type: 'h2', id: 'rebase', text: 'What git rebase does' },
      {
        type: 'p',
        text: 'Rebasing moves your commits so they start from a new base. Git takes each commit on your branch that isn’t on the target, and replays it on top of the target’s tip. The changes are the same, but each replayed commit is a new commit with a new hash, because its parent changed. The result is linear history, as if you had started your work from the latest main.',
      },
      {
        type: 'p',
        text: 'Because the commits are new, a rebased branch has diverged from its copy on the remote, and pushing needs a force push. Use --force-with-lease rather than --force: it refuses to overwrite the remote branch if someone else pushed to it since you last fetched.',
      },
      { type: 'h2', id: 'interactive-rebase', text: 'Interactive rebase: cleaning up before review' },
      {
        type: 'p',
        text: 'git rebase -i opens a todo list of your commits and lets you edit history before anyone reviews it: squash “fix typo” commits into the commit they fix, reword unclear messages, reorder commits, or drop experiments. A branch that tells a clear story in four commits is much easier to review than one with twenty work-in-progress commits.',
      },
      {
        type: 'code',
        lang: 'bash',
        code: `git rebase -i origin/main

# The editor shows one line per commit, oldest first:
pick 3f1c2a1 Add order export endpoint
fixup 9b7d0e4 Fix typo in export query
reword 51aa3c9 Add CSV headers
drop 0c4e8f2 WIP debugging
# pick = keep, reword = edit message, squash/fixup = fold into previous, drop = remove

# Mark fixes as you go, then let Git arrange them:
git commit --fixup=3f1c2a1
git rebase -i --autosquash origin/main

# If anything goes wrong:
git rebase --abort      # mid-rebase: back to where you started
git reflog              # after the fact: find the old tip and reset to it`,
      },
      { type: 'h2', id: 'golden-rule', text: 'The golden rule of rebasing' },
      {
        type: 'p',
        text: 'Never rebase commits that other people have based work on. If you rewrite main, or a shared feature branch a colleague has pulled, their history now contains commits that no longer exist upstream, and the next pull produces duplicates and confusing conflicts. Rebasing your own branch before it is merged is fine, even after pushing it for review, as long as nobody else is committing to it. When a branch is shared, coordinate first or merge instead.',
      },
      {
        type: 'p',
        text: 'Two settings make rebase-based workflows pleasant. rerere.enabled remembers how you resolved a conflict and reapplies it if the same conflict appears again, which helps when rebasing a long branch repeatedly. pull.rebase avoids accidental merge commits when pulling your own branch.',
      },
      { type: 'h2', id: 'team-workflow', text: 'What teams should actually do' },
      {
        type: 'p',
        text: 'A workflow that works for most product teams: short-lived feature branches; rebase your branch onto main to pick up changes while you work; clean it up with interactive rebase before requesting review; never rewrite main. For the final integration, pick one strategy in the repository settings and stick to it. Squash merging turns each pull request into one commit on main, which keeps history tidy and makes reverting a feature a single git revert, at the cost of losing the individual commits. A rebase merge keeps well-structured commits linear. A merge commit preserves the branch exactly and records when the pull request landed.',
      },
      {
        type: 'p',
        text: 'Whatever you choose, consistency matters more than the choice. Mixed strategies produce history nobody can read, and the arguments resurface on every pull request.',
      },
      {
        type: 'ul',
        items: [
          'Merge preserves history and never rewrites commits; rebase replays commits onto a new base for linear history.',
          'Use interactive rebase and --fixup with --autosquash to clean up your branch before review.',
          'Golden rule: don’t rebase commits others have built on. Never rewrite main.',
          'Push rebased branches with --force-with-lease, and lean on git rebase --abort and git reflog to recover.',
          'Pick one merge strategy per repository — squash is a sensible default — and enforce it in settings.',
        ],
      },
    ],
  },

  // ───────────────────────── Frontend system design interview ─────────────────────────
  {
    slug: 'frontend-system-design-interview',
    title: 'Frontend system design interview: a framework and a worked example (large data grid)',
    seoTitle: 'Frontend System Design Interview: Framework + Example',
    description:
      'Frontend system design interview guide: a five-step framework for requirements, architecture, data, API and performance, applied to a 500K-row grid.',
    published: D,
    updated: D,
    tags: ['React', 'Career'],
    relatedCase: 'ag-grid-ssrm-500k-records',
    draft: false,
    body: [
      {
        type: 'p',
        text: 'Frontend system design interviews ask you to design a client application or a complex component — a news feed, a chat app, an autocomplete, a data grid — in about 45 minutes. There is no single correct answer. What interviewers assess is whether you can turn a vague prompt into clear requirements, structure a solution, make trade-offs explicitly, and go deep where it matters. A repeatable framework keeps you on track.',
      },
      { type: 'h2', id: 'framework', text: 'A five-step framework' },
      {
        type: 'p',
        text: 'A widely used structure is RADIO: Requirements, Architecture, Data model, Interface (API), Optimisations. Budget roughly five to eight minutes for requirements, ten for architecture and data, ten for the API, and the rest for optimisations and deep dives. Say the structure out loud so the interviewer can steer you.',
      },
      {
        type: 'ul',
        items: [
          'Requirements: functional scope, non-functional goals (scale, devices, accessibility, offline), and what is explicitly out of scope.',
          'Architecture: the main components and how data flows between them, sketched as boxes and arrows.',
          'Data model: client-side state, where each piece lives, and what is server data versus UI state.',
          'Interface: the server API and the component API, with concrete request and response shapes.',
          'Optimisations: performance, network, accessibility, error handling, and anything the requirements made important.',
        ],
      },
      { type: 'h2', id: 'requirements', text: 'Worked example: requirements for a large data grid' },
      {
        type: 'p',
        text: 'Prompt: “Design a data grid for an operations team that browses an orders table with 500,000 rows.” Start by asking, not drawing. Which features: sorting, filtering, column resizing, inline editing, selection, export? How fresh must data be — can rows change while someone is looking? Desktop only, or tablets too? Is keyboard navigation required? A reasonable agreed scope: sort and filter on any column, smooth scrolling through the full dataset, row selection, inline editing of a few fields, desktop browsers, keyboard accessible, data updated every few minutes.',
      },
      {
        type: 'p',
        text: 'The key insight comes from the numbers. Downloading 500,000 rows is slow and memory hungry, and rendering that many DOM nodes would freeze the page. So the server must own sorting and filtering, the client fetches rows in blocks, and only visible rows are rendered. Saying this early signals that you reason from constraints.',
      },
      { type: 'h2', id: 'architecture-and-data', text: 'Architecture and data model' },
      {
        type: 'p',
        text: 'Components: a Grid shell owning the query state (sort, filters, column layout); a Header row with sort and filter controls; a virtualised Body that renders only visible rows; a BlockCache that maps block index to rows for the current query; and a data layer that fetches blocks. Query state can live in the URL so views are shareable and survive reloads. Server data lives only in the block cache, keyed by query, so changing a filter discards stale blocks instead of mixing results. Editing uses optimistic updates with rollback on failure.',
      },
      {
        type: 'code',
        lang: 'ts',
        code: `type SortItem = { colId: string; dir: 'asc' | 'desc' }
type FilterItem = {
  colId: string
  op: 'eq' | 'contains' | 'gte' | 'lte'
  value: string | number
}

// POST /orders/rows
type RowsRequest = {
  startRow: number   // inclusive
  endRow: number     // exclusive; endRow - startRow = block size
  sort: SortItem[]
  filters: FilterItem[]
}

type RowsResponse<T> = {
  rows: T[]
  total: number      // sizes the scrollbar for the whole result set
  version: string    // lets the client detect data changing between blocks
}`,
      },
      { type: 'h2', id: 'interface', text: 'Interface: server API and component API' },
      {
        type: 'p',
        text: 'Offset pagination by row index suits a grid because the scrollbar maps directly to row positions; mention that keyset pagination is faster deep into large tables but makes jumping to an arbitrary scroll position harder, and that a stable tie-breaker such as id must be part of every sort. The server allow-lists sortable and filterable columns and binds values as parameters. For the component API, describe props such as columns, a datasource with a getRows function, rowHeight, onSelectionChange and onCellEdit.',
      },
      { type: 'h2', id: 'optimisations', text: 'Optimisations and deep dives' },
      {
        type: 'code',
        lang: 'ts',
        code: `const BLOCK_SIZE = 100

function visibleBlocks(
  scrollTop: number,
  viewportHeight: number,
  rowHeight: number,
  total: number,
  overscanRows = 20,
): number[] {
  const first = Math.max(0, Math.floor(scrollTop / rowHeight) - overscanRows)
  const last = Math.min(
    total - 1,
    Math.ceil((scrollTop + viewportHeight) / rowHeight) + overscanRows,
  )
  const blocks: number[] = []
  for (let b = Math.floor(first / BLOCK_SIZE); b <= Math.floor(last / BLOCK_SIZE); b++) {
    blocks.push(b)
  }
  return blocks
}`,
      },
      {
        type: 'ul',
        items: [
          'Virtualisation: fixed row height makes visible rows a simple calculation; overscan avoids blank rows during fast scrolls. Browsers cap element height, so very large row counts may need scaled scrolling.',
          'Network: debounce block loads while the scrollbar is dragged, cancel in-flight requests with AbortController when the query changes, and evict least-recently-used blocks to keep memory flat.',
          'Consistency: if the version changes between blocks, refresh visible blocks rather than showing duplicated or missing rows.',
          'Rendering: memoise cells, avoid layout reads during scroll, and keep cell renderers cheap.',
          'Accessibility: the ARIA grid role with aria-rowcount and aria-rowindex so screen readers know the true size, plus arrow-key navigation and visible focus.',
          'Errors and loading: skeleton rows per block, retry for a failed block without resetting the grid, and clear empty states for filters with no results.',
        ],
      },
      {
        type: 'p',
        text: 'Close by mentioning what you would build versus buy. A mature grid library such as AG Grid’s Server-Side Row Model already implements block loading, caching and virtualisation, and the related case study shows that approach on a dataset of this size.',
      },
      {
        type: 'note',
        text: 'The framework in one line: clarify requirements and constraints, sketch components and data flow, define state and API shapes concretely, then go deep on the optimisations your requirements made important — and narrate the trade-offs as you go.',
      },
    ],
  },
]
