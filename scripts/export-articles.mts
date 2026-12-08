/**
 * Export every published article to Markdown for cross-posting on dev.to and
 * Hashnode. Each file carries `canonical_url` pointing back to satwik-kanhere.in,
 * so search engines credit the original and every cross-post is a backlink.
 *
 *   npm run export:articles   ->  exports/articles/<slug>.md
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { POSTS, type Block } from '../src/content/writing.ts'

const SITE = 'https://satwik-kanhere.in'
const OUT = join(process.cwd(), 'exports', 'articles')
mkdirSync(OUT, { recursive: true })

const md = (b: Block): string => {
  switch (b.type) {
    case 'p':
      return b.text
    case 'h2':
      return `## ${b.text}`
    case 'h3':
      return `### ${b.text}`
    case 'ul':
      return b.items.map((i) => `- ${i}`).join('\n')
    case 'code':
      return '```' + b.lang + '\n' + b.code + '\n```'
    case 'note':
      return `> ${b.text}`
  }
}

// dev.to allows up to 4 lowercase alphanumeric tags
const devtoTags = (tags: string[]) =>
  tags.map((t) => t.toLowerCase().replace(/[^a-z0-9]/g, '')).filter(Boolean).slice(0, 4)

let count = 0
for (const p of POSTS.filter((x) => !x.draft)) {
  const url = `${SITE}/writing/${p.slug}`
  const front = [
    '---',
    `title: ${JSON.stringify(p.title)}`,
    `description: ${JSON.stringify(p.description)}`,
    `published: false`,
    `tags: ${devtoTags(p.tags).join(', ')}`,
    `canonical_url: ${url}`,
    `cover_image: ${url}/opengraph-image`,
    '---',
  ].join('\n')
  const body = p.body.map(md).join('\n\n')
  const footer = `\n\n---\n\n*Originally published at [satwik-kanhere.in](${url}). I’m Satwik Kanhere, a software engineer in Bengaluru — more articles at [satwik-kanhere.in/writing](${SITE}/writing).*\n`
  writeFileSync(join(OUT, `${p.slug}.md`), `${front}\n\n${body}${footer}`)
  count++
}
console.log(`Exported ${count} articles to exports/articles/`)
