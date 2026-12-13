import { PROFILE } from '@/content/profile'

/**
 * POST /api/notify — emails the site owner when a visitor clicks a hiring link
 * (Hire me, résumé, email, phone, WhatsApp, LinkedIn, GitHub, X).
 * The browser side lives in src/components/ClickNotify.tsx.
 *
 * ── Setup (Vercel → Project → Settings → Environment Variables) ──────────────
 *   RESEND_API_KEY  required  API key from https://resend.com/api-keys (starts with "re_")
 *   NOTIFY_EMAIL    optional  Where alerts go. Default: PROFILE.email
 *   NOTIFY_FROM     optional  Sender, e.g. "Portfolio <alerts@satwik-kanhere.in>".
 *                             Needs the domain verified in Resend. Default: onboarding@resend.dev
 *                             (which can only send to the email your Resend account uses).
 * After adding or changing a variable, redeploy — Vercel only reads them at deploy time.
 *
 * ── When an email is sent ─────────────────────────────────────────────────────
 *   • Only on a hiring-link click — plain page visits never send mail.
 *   • Skipped for bots / PageSpeed / crawlers (user-agent check).
 *   • At most one per visitor + link per minute (browser and server both enforce it).
 *   • Without RESEND_API_KEY the route returns 204 and does nothing.
 *
 * ── What it contains ──────────────────────────────────────────────────────────
 *   Link clicked, page, this visit's source, first-ever source + landing page,
 *   pages viewed this visit, visit count, approx. city/country (Vercel geo headers),
 *   device / browser / OS, language, timezone and time (IST).
 *   It cannot identify the person — there is no login — only where they came from.
 */

const BOT = /bot|crawl|spider|slurp|lighthouse|headless|pagespeed|preview|monitor|curl|wget|python|axios/i
const recent = new Map<string, number>()

/** Empty response with an x-notify header saying what happened (no secrets) — handy for debugging in DevTools. */
const done = (reason: string, status = 204) => new Response(null, { status, headers: { 'x-notify': reason, 'cache-control': 'no-store' } })

const clip = (v: unknown, n = 300) => (typeof v === 'string' ? v.slice(0, n) : '')
const esc = (v: string) => v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

function sourceOf(ref: string, utm: string) {
  if (utm) return utm
  if (!ref) return 'Direct / unknown'
  try {
    const h = new URL(ref).hostname.replace(/^www\./, '')
    if (/google\./.test(h)) return `Google search (${h})`
    if (/bing\.com|duckduckgo|yahoo\./.test(h)) return `Search (${h})`
    if (/linkedin|lnkd\.in/.test(h)) return 'LinkedIn'
    if (/t\.co$|twitter|x\.com/.test(h)) return 'X / Twitter'
    if (/github/.test(h)) return 'GitHub'
    if (/dev\.to|hashnode|medium/.test(h)) return `Blog (${h})`
    return h
  } catch {
    return ref
  }
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY
  if (!key) return done('no-key')

  const ua = req.headers.get('user-agent') || ''
  if (BOT.test(ua)) return done('bot')

  let d: Record<string, unknown>
  try {
    const text = await req.text()
    if (text.length > 4000) return done('too-large', 413)
    d = JSON.parse(text)
  } catch {
    return done('bad-json', 400)
  }

  // Best-effort throttle: one email per visitor + link per minute (stops double-click spam).
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim()
  const dedupe = `${ip}|${clip(d.href)}`
  const now = Date.now()
  if ((recent.get(dedupe) || 0) > now - 60_000) return done('throttled')
  recent.set(dedupe, now)
  if (recent.size > 500) recent.clear()

  const h = (n: string) => decodeURIComponent(req.headers.get(n) || '')
  const where = [h('x-vercel-ip-city'), h('x-vercel-ip-country-region'), h('x-vercel-ip-country')].filter(Boolean).join(', ') || 'Unknown'
  const device = /mobile|android|iphone/i.test(ua) ? 'Mobile' : /ipad|tablet/i.test(ua) ? 'Tablet' : 'Desktop'
  const browser = /edg\//i.test(ua) ? 'Edge' : /chrome|crios/i.test(ua) ? 'Chrome' : /firefox|fxios/i.test(ua) ? 'Firefox' : /safari/i.test(ua) ? 'Safari' : 'Other'
  const os = /windows/i.test(ua) ? 'Windows' : /mac os/i.test(ua) && !/iphone|ipad/i.test(ua) ? 'macOS' : /iphone|ipad/i.test(ua) ? 'iOS' : /android/i.test(ua) ? 'Android' : /linux/i.test(ua) ? 'Linux' : 'Other'

  const label = clip(d.label, 80) || 'link'
  const firstSource = sourceOf(clip(d.firstRef), clip(d.firstUtm))
  const rows: [string, string][] = [
    ['Clicked', `${label} → ${clip(d.href)}`],
    ['On page', clip(d.page)],
    ['Came from (this visit)', sourceOf(clip(d.ref), clip(d.utm))],
    ['First found the site via', `${firstSource}${d.firstLanding ? ` · landed on ${clip(d.firstLanding)}` : ''}`],
    ['Visits so far', String(Number(d.visits) || 1)],
    ['Pages this visit', clip(d.trail, 600) || clip(d.page)],
    ['Location (approx.)', where],
    ['Device', `${device} · ${browser} · ${os}${d.screen ? ` · ${clip(d.screen, 20)}` : ''}`],
    ['Language / timezone', `${clip(d.lang, 20)} · ${clip(d.tz, 40)}`],
    ['Time', new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }) + ' IST'],
  ]

  const html = `<div style="font:14px/1.5 -apple-system,Segoe UI,sans-serif;color:#111">
<h2 style="margin:0 0 4px;font-size:18px">Someone clicked “${esc(label)}”</h2>
<p style="margin:0 0 16px;color:#555">on satwik-kanhere.in</p>
<table style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0">${esc(v)}</td></tr>`)
    .join('')}</table></div>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.NOTIFY_FROM || 'Portfolio <onboarding@resend.dev>',
      to: [process.env.NOTIFY_EMAIL || PROFILE.email],
      // Time in the subject so Gmail never folds alerts into one old thread.
      subject: `🔔 ${label} clicked · ${where} · via ${firstSource} · ${new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })} IST`,
      headers: { 'X-Entity-Ref-ID': `${now}-${Math.random().toString(36).slice(2)}` },
      html,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
    }),
  })
  if (res.ok) return done('sent')
  // Shows up in Vercel → Project → Logs. Typical causes: wrong key (401/403), or the
  // resend.dev test sender only being allowed to mail the Resend account's own address (403).
  console.error('[notify] Resend failed', res.status, await res.text())
  return done(`resend-${res.status}`, 502)
}
