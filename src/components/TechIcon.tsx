import {
  siClaude,
  siCloudflare,
  siCss,
  siCursor,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGooglecloud,
  siHtml5,
  siJavascript,
  siJira,
  siLighthouse,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siReactquery,
  siRedux,
  siSentry,
  siSocketdotio,
  siSqlalchemy,
  siStackblitz,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWordpress,
  siZod,
} from 'simple-icons'

/**
 * Logo for a technology or topic. Brand marks come from Simple Icons (CC0) and
 * render as inline SVG at build time — no requests, no client JS. Concepts
 * without a brand get a simple line glyph.
 */
type Brand = { path: string; hex: string }
const b = (i: { path: string; hex: string }, hex?: string): Brand => ({ path: i.path, hex: hex ?? `#${i.hex}` })

// Very dark brand colours are drawn in the theme ink so they stay visible in dark themes.
const INK = 'currentColor'
const BRANDS: Record<string, Brand> = {
  typescript: b(siTypescript),
  javascript: b(siJavascript, '#E8C400'),
  java: b(siOpenjdk, INK),
  'next.js': b(siNextdotjs, INK),
  react: b(siReact, '#149ECA'),
  'tailwind css': b(siTailwindcss),
  html5: b(siHtml5),
  css: b(siCss),
  css3: b(siCss),
  fastapi: b(siFastapi),
  'node.js': b(siNodedotjs),
  'express.js': b(siExpress, INK),
  express: b(siExpress, INK),
  postgresql: b(siPostgresql),
  mongodb: b(siMongodb),
  mysql: b(siMysql),
  prisma: b(siPrisma, INK),
  gcp: b(siGooglecloud),
  'google cloud': b(siGooglecloud),
  docker: b(siDocker),
  cloudflare: b(siCloudflare),
  sentry: b(siSentry),
  jira: b(siJira),
  cursor: b(siCursor, INK),
  claude: b(siClaude),
  python: b(siPython),
  zod: b(siZod),
  git: b(siGit),
  vercel: b(siVercel, INK),
  wordpress: b(siWordpress),
  php: b(siPhp),
  redux: b(siRedux),
  'tanstack query': b(siReactquery),
  sqlalchemy: b(siSqlalchemy),
  webcontainers: b(siStackblitz),
  mcp: b(siModelcontextprotocol, INK),
  websockets: b(siSocketdotio, INK),
  'core web vitals': b(siLighthouse),
  'web vitals': b(siLighthouse),
}

/** Line glyphs (24×24, stroke) for non-brand topics. */
const GLYPHS: Record<string, string> = {
  sql: 'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  rest: 'M7 8 3 12l4 4M17 8l4 4-4 4M14 4l-4 16',
  'rest apis': 'M7 8 3 12l4 4M17 8l4 4-4 4M14 4l-4 16',
  performance: 'M12 14l4-4M3.3 17a9 9 0 1 1 17.4 0',
  'performance optimization': 'M12 14l4-4M3.3 17a9 9 0 1 1 17.4 0',
  'cdn caching': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z',
  caching: 'M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 17.5l9 5 9-5',
  'content hashing': 'M5 9h14M5 15h14M10 3 8 21M16 3l-2 18',
  'cache-busting': 'M5 9h14M5 15h14M10 3 8 21M16 3l-2 18',
  'code reviews': 'M6 3v12M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 9c0 6-12 3-12 9',
  agile: 'M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5',
  scrum: 'M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5',
  'component architecture': 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  seo: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  'structured data': 'M8 4H6a2 2 0 0 0-2 2v4l-2 2 2 2v4a2 2 0 0 0 2 2h2M16 4h2a2 2 0 0 1 2 2v4l2 2-2 2v4a2 2 0 0 1-2 2h-2',
  security: 'M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6l-8-3Z',
  authentication: 'M15 7a4 4 0 1 1-4 4M11 11 3 19v2h3l1-1v-2h2l1-1v-2h1',
  devops: 'M12 12c-2-2.7-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.3 6-4Zm0 0c2 2.7 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.3-6 4Z',
  testing: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3',
  'real-time': 'M3 12h4l3-7 4 14 3-7h4',
  ai: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z',
  'optimistic ui': 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z',
  kanban: 'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v7h-4z',
  'drag and drop': 'M12 3v18M3 12h18M12 3 9 6M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3',
  'dnd-kit': 'M12 3v18M3 12h18M12 3 9 6M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3',
  'e-commerce': 'M3 4h2l2.4 11.2a2 2 0 0 0 2 1.8h7.7a2 2 0 0 0 2-1.6L21 8H6M9 21h.01M18 21h.01',
  'developer tools': 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z',
  career: 'M4 8h16v12H4zM9 8V5h6v3M4 13h16',
  accessibility: 'M12 4a1.5 1.5 0 1 0 0 .01M5 8l7 2 7-2M12 10v4l-3 6M12 14l3 6',
  ux: 'M4 4l7 17 2.5-7.5L21 11 4 4Z',
  saas: 'M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7Z',
  'background jobs': 'M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z',
  teamwork: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M21 20a6 6 0 0 0-4-5.7',
  workflow: 'M4 6h6v4H4zM14 14h6v4h-6zM7 10v4a2 2 0 0 0 2 2h5',
  'ag-grid ssrm': '',
}

/** AG Grid mark — geometry from ag-grid.com's own logo. */
function AgGrid({ size }: { size: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox='4 4 56 40'>
      <path fill='#55b4c8' d='M51 10h7v8h-7zM58 10H41l-8 8h25z' />
      <path fill='#ff8c00' d='M36 22h7v8h-7zM43 30v-8H29l-8 8z' />
      <path fill='#f00' d='M24 34h7v8h-7zM13 38l4-4h14v8H13z' />
      <path fill='#b4bebe' d='M11 6h7v8h-7zM41 10l-4 4H11V6h30zM16 18h7v8h-7zM16 26h9l8-8H16zM6 30h7v8H6zM6 38h7l8-8H6z' />
    </svg>
  )
}

/** Arobix mark (from the Arobix project). */
function Arobix({ size }: { size: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox='0 0 24 24'>
      <path d='M12 1.6v20.8M3 6.8l18 10.4M21 6.8 3 17.2' stroke='#c2352f' strokeWidth='3' strokeLinecap='round' fill='none' />
    </svg>
  )
}

/** Flux mark: a stylised flow "F" made of two streams. */
function Flux({ size }: { size: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox='0 0 24 24' fill='none' strokeLinecap='round' strokeWidth='2.6'>
      <path d='M6 21V9a5 5 0 0 1 5-5h7' stroke='#7c5cff' />
      <path d='M6 13h6.5a3.5 3.5 0 0 0 3.5-3.5' stroke='#22b3e6' />
    </svg>
  )
}

const norm = (name: string) =>
  name
    .toLowerCase()
    .replace(/\s*\(.*\)$/, '')
    .trim()

export function hasTechIcon(name: string) {
  const k = norm(name)
  return k in BRANDS || k in GLYPHS || k.startsWith('ag-grid') || k.startsWith('ag grid')
}

export default function TechIcon({ name, size = 14, className = '' }: { name: string; size?: number; className?: string }) {
  const k = norm(name)
  if (k.startsWith('ag-grid') || k.startsWith('ag grid')) return <AgGrid size={size} />
  if (k === 'arobix') return <Arobix size={size} />
  if (k === 'flux') return <Flux size={size} />
  const brand = BRANDS[k]
  if (brand)
    return (
      <svg aria-hidden width={size} height={size} viewBox='0 0 24 24' fill={brand.hex} className={`shrink-0 ${className}`}>
        <path d={brand.path} />
      </svg>
    )
  const glyph = GLYPHS[k] || 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.9'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={`shrink-0 opacity-75 ${className}`}>
      <path d={glyph} />
    </svg>
  )
}
