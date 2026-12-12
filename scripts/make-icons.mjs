/**
 * Generates the favicon set from one design: an "SK" monogram in Geist on the
 * site's bright orange accent (stands out in search results), with a navy dot.
 * Run: node scripts/make-icons.mjs
 */
import { readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import sharp from 'sharp'

const require = createRequire(import.meta.url)
const ogDir = require.resolve('next/dist/compiled/@vercel/og/index.node.js').replace(/index\.node\.js$/, '')
const { ImageResponse } = await import(ogDir + 'index.node.js')
const geist = await readFile(ogDir + 'Geist-Regular.ttf')

const NAVY = '#082e44'
const ORANGE = '#ff4f0f'
const h = (type, style, children) => ({ type, props: { style, children } })

/** safe: fraction of the canvas the monogram may use (smaller for maskable icons). */
function mark(size, { rounded, safe = 1, tiny = false }) {
  const s = size * safe
  return h(
    'div',
    {
      width: size,
      height: size,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: ORANGE,
      borderRadius: rounded ? size * 0.22 : 0,
    },
    [
      h(
        'div',
        { display: 'flex', alignItems: 'flex-end', marginTop: s * 0.02 },
        [
          h(
            'div',
            {
              display: 'flex',
              color: '#ffffff',
              fontFamily: 'Geist',
              fontSize: s * (tiny ? 0.62 : 0.5),
              letterSpacing: -s * 0.035,
              lineHeight: 1,
              WebkitTextStroke: `${s * (tiny ? 0.03 : 0.018)}px #ffffff`,
            },
            'SK'
          ),
          ...(tiny ? [] : [h('div', { width: s * 0.09, height: s * 0.09, borderRadius: 999, background: NAVY, marginLeft: s * 0.035, marginBottom: s * 0.06 })]),
        ]
      ),
    ]
  )
}

async function png(size, opts) {
  const res = new ImageResponse(mark(size, opts), { width: size, height: size, fonts: [{ name: 'Geist', data: geist, weight: 400 }] })
  return Buffer.from(await res.arrayBuffer())
}

const big = await png(512, { rounded: true })
const square = await png(512, { rounded: false })
const maskable = await png(512, { rounded: false, safe: 0.72 })
const resize = (buf, n) => sharp(buf).resize(n, n).png().toBuffer()

await writeFile('public/icon-512.png', big)
await writeFile('public/icon-192.png', await resize(big, 192))
await writeFile('public/apple-touch-icon.png', await resize(square, 180))
await writeFile('public/icon-maskable-512.png', maskable)
await writeFile('public/icon-maskable-192.png', await resize(maskable, 192))

// favicon.ico with PNG-encoded 16, 32 and 48 px images.
const sizes = [16, 32, 48]
const tiny = await png(512, { rounded: true, tiny: true })
const imgs = await Promise.all(sizes.map((n) => resize(n === 16 ? tiny : big, n)))
const header = Buffer.alloc(6 + 16 * sizes.length)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(sizes.length, 4)
let offset = header.length
sizes.forEach((n, i) => {
  const e = 6 + i * 16
  header.writeUInt8(n, e)
  header.writeUInt8(n, e + 1)
  header.writeUInt16LE(1, e + 4)
  header.writeUInt16LE(32, e + 6)
  header.writeUInt32LE(imgs[i].length, e + 8)
  header.writeUInt32LE(offset, e + 12)
  offset += imgs[i].length
})
await writeFile('public/favicon.ico', Buffer.concat([header, ...imgs]))
console.log('icons written')
