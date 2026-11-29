/**
 * IndexNow: tell Bing, Yandex, Seznam, Naver (and DuckDuckGo/Yahoo via Bing)
 * that pages changed, so they recrawl right away instead of whenever.
 *
 * Run after a production deploy:   npm run indexnow
 *
 * The key is public by design — search engines verify it by fetching
 * https://satwik-kanhere.in/41c4975c460dada97b92dace4d81636e.txt from this site.
 */
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://satwik-kanhere.in').replace(/\/$/, '')
const KEY = '41c4975c460dada97b92dace4d81636e'

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
if (!urlList.length) throw new Error('No URLs found in sitemap — is the site deployed?')

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
})
console.log(`IndexNow: submitted ${urlList.length} URLs → HTTP ${res.status}`)
if (!res.ok && res.status !== 202) process.exitCode = 1
