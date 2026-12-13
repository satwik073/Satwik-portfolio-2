/**
 * Small, decorative UI "screens" for each case study — pure HTML/CSS, no image
 * requests. Each one sketches the kind of interface the case study is about.
 */
const bar = (w: number, tone = 'bg-ink/12') => <span className={`block h-1.5 rounded-full ${tone}`} style={{ width: `${w}%` }} />

function Chrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className='flex h-full flex-col'>
      <div className='flex items-center gap-1.5 border-b border-line px-3 py-2'>
        <span className='h-2 w-2 rounded-full bg-[#ff5f57]' />
        <span className='h-2 w-2 rounded-full bg-[#febc2e]' />
        <span className='h-2 w-2 rounded-full bg-[#28c840]' />
        <span className='ml-2 truncate font-mono text-[9.5px] text-ink-2'>{title}</span>
      </div>
      <div className='min-h-0 flex-1 p-3'>{children}</div>
    </div>
  )
}

function Grid() {
  const rows = [70, 52, 84, 61, 76, 45, 66]
  return (
    <Chrome title='orders · 1–7 of 500,000'>
      <div className='grid grid-cols-[22px_1fr_1fr_34px] gap-x-2 border-b border-line pb-1.5 font-mono text-[8.5px] uppercase text-ink-2'>
        <span>#</span>
        <span>SKU</span>
        <span>Name</span>
        <span className='text-right'>Qty</span>
      </div>
      {rows.map((w, i) => (
        <div key={i} className={`grid grid-cols-[22px_1fr_1fr_34px] items-center gap-x-2 py-[5px] ${i === 2 ? '-mx-1.5 rounded-[4px] bg-[#e8f0ff] px-1.5' : ''}`}>
          <span className='num font-mono text-[8.5px] text-ink-2'>{String(i + 1).padStart(3, '0')}</span>
          {bar(w)}
          {bar(100 - w / 2, 'bg-ink/8')}
          <span className='ml-auto h-1.5 w-5 rounded-full bg-ink/20' />
        </div>
      ))}
    </Chrome>
  )
}

function Catalog() {
  const tones = ['#ffe3d3', '#dff3e6', '#e3e9ff', '#fff1c7', '#f1e3ff', '#d9f2f4']
  return (
    <Chrome title='catalog · 100,248 SKUs'>
      <div className='mb-2 h-5 rounded-full bg-paper-2' />
      <div className='grid grid-cols-3 gap-2'>
        {tones.map((t, i) => (
          <div key={i} className='rounded-[6px] border border-line p-1.5'>
            <div className='aspect-square rounded-[4px]' style={{ background: t }} />
            <div className='mt-1.5 space-y-1'>
              {bar(80)}
              {bar(45, 'bg-ink/8')}
            </div>
          </div>
        ))}
      </div>
    </Chrome>
  )
}

/** Dark editor shell: title bar, file tree, tab strip and a line-numbered body. */
function Editor({ files, active, tab, children }: { files: string[]; active: number; tab: string; children: React.ReactNode }) {
  return (
    <div className='flex h-full flex-col bg-[#0d1117] font-mono text-[9px] text-[#e6edf3]'>
      <div className='flex items-center gap-1.5 border-b border-[#21262d] bg-[#161b22] px-3 py-1.5'>
        <span className='h-2 w-2 rounded-full bg-[#ff5f57]' />
        <span className='h-2 w-2 rounded-full bg-[#febc2e]' />
        <span className='h-2 w-2 rounded-full bg-[#28c840]' />
        <span className='ml-3 flex items-center gap-1 rounded-t-[4px] border-x border-t border-[#30363d] bg-[#0d1117] px-2 py-[3px] text-[8.5px]'>
          <span className='h-1.5 w-1.5 rounded-full bg-[#2f81f7]' />
          {tab}
        </span>
      </div>
      <div className='flex min-h-0 flex-1'>
        <ul className='w-[72px] shrink-0 space-y-[3px] border-r border-[#21262d] bg-[#010409] px-2 py-2 text-[8px] text-[#9ea7b3]'>
          {files.map((f, i) => (
            <li key={f} className={`truncate rounded-[3px] px-1 py-[1px] ${i === active ? 'bg-[#1f6feb33] text-[#e6edf3]' : ''}`}>
              {f}
            </li>
          ))}
        </ul>
        <div className='min-w-0 flex-1 py-2'>{children}</div>
      </div>
    </div>
  )
}

type Tok = [string, string]
/** One code line with a gutter number and an optional diff marker (+ / -). */
function Ln({ n, mark, toks }: { n: number; mark?: '+' | '-'; toks: Tok[] }) {
  const bg = mark === '+' ? 'bg-[#2ea04326]' : mark === '-' ? 'bg-[#f8514926]' : ''
  return (
    <div className={`flex items-center whitespace-pre leading-[15px] ${bg}`}>
      <span className='w-6 shrink-0 select-none pr-1.5 text-right text-[#7d8590]'>{n}</span>
      <span className={`w-2.5 shrink-0 ${mark === '+' ? 'text-[#3fb950]' : 'text-[#f85149]'}`}>{mark ?? ' '}</span>
      <span className='truncate'>
        {toks.map(([c, t], i) => (
          <span key={i} style={{ color: c }}>
            {t}
          </span>
        ))}
      </span>
    </div>
  )
}
const K = '#ff7b72', F = '#d2a8ff', S = '#a5d6ff', V = '#e6edf3', C = '#8b949e', N = '#79c0ff', G = '#7ee787'

function Migration() {
  return (
    <Editor files={['app', 'products', 'page.tsx', 'layout.tsx', 'lib', 'api.ts']} active={2} tab='page.tsx'>
      <Ln n={1} mark='-' toks={[[C, '<?php '], [F, 'get_template_part'], [V, '('], [S, "'loop'"], [V, ') ?>']]} />
      <Ln n={2} mark='-' toks={[[C, '<?php '], [F, 'wp_footer'], [V, '(); ?>']]} />
      <Ln n={1} mark='+' toks={[[K, 'export default async function '], [F, 'Page'], [V, '() {']]} />
      <Ln n={2} mark='+' toks={[[K, '  const '], [V, 'items = '], [K, 'await '], [F, 'getProducts'], [V, '()']]} />
      <Ln n={3} mark='+' toks={[[K, '  return '], [G, '<ProductGrid '], [N, 'items'], [V, '={items} />']]} />
      <Ln n={4} mark='+' toks={[[V, '}']]} />
      <Ln n={5} toks={[[C, '// ISR: revalidate hourly']]} />
      <Ln n={6} toks={[[K, 'export const '], [N, 'revalidate'], [V, ' = '], [N, '3600']]} />
    </Editor>
  )
}

function Kanban() {
  const cols = [
    { t: 'Lead', n: 3, c: '#e3e9ff' },
    { t: 'Qualified', n: 2, c: '#fff1c7' },
    { t: 'Won', n: 2, c: '#dff3e6' },
  ]
  return (
    <Chrome title='crm · pipeline'>
      <div className='grid grid-cols-3 gap-2'>
        {cols.map((c) => (
          <div key={c.t} className='rounded-[6px] bg-paper-2 p-1.5'>
            <p className='mb-1.5 font-mono text-[8.5px] uppercase text-ink-2'>{c.t}</p>
            <div className='space-y-1.5'>
              {Array.from({ length: c.n }).map((_, i) => (
                <div key={i} className={`space-y-1 rounded-[4px] bg-paper p-1.5 shadow-sm ${c.t === 'Qualified' && i === 0 ? 'rotate-[-3deg] ring-1 ring-ink/10' : ''}`}>
                  <span className='block h-1.5 w-8 rounded-full' style={{ background: c.c }} />
                  {bar(85)}
                  {bar(55, 'bg-ink/8')}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Chrome>
  )
}

function Cart() {
  return (
    <Chrome title='carts · 3 open'>
      <div className='mb-2 flex gap-1.5'>
        {['Main', 'Store #2', 'Reorder'].map((t, i) => (
          <span key={t} className={`rounded-full px-2 py-0.5 text-[8.5px] font-medium ${i === 0 ? 'bg-ink text-paper' : 'bg-paper-2 text-ink-2'}`}>
            {t}
          </span>
        ))}
      </div>
      {[64, 48, 72, 40].map((w, i) => (
        <div key={i} className='flex items-center gap-2 border-b border-line py-1.5 last:border-0'>
          <span className='h-5 w-5 shrink-0 rounded-[4px] bg-paper-2' />
          <span className='flex-1 space-y-1'>
            {bar(w)}
            {bar(w / 2, 'bg-ink/8')}
          </span>
          <span className='font-mono text-[8.5px] text-ink-2'>×{(i + 1) * 12}</span>
        </div>
      ))}
      <div className='mt-2 flex items-center justify-between'>
        <span className='font-mono text-[8.5px] text-ink-2'>1,024 items</span>
        <span className='rounded-full bg-ink px-2.5 py-1 text-[8.5px] font-medium text-paper'>Checkout</span>
      </div>
    </Chrome>
  )
}

function Speed() {
  return (
    <Chrome title='page load · p75'>
      <div className='flex h-[110px] items-end gap-1.5 border-b border-line pb-1'>
        {[92, 88, 90, 85, 70, 52, 40, 34, 32, 31].map((h, i) => (
          <span key={i} className={`flex-1 rounded-t-[3px] ${i < 4 ? 'bg-ink/15' : 'bg-[#22a35a]'}`} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className='mt-2 flex items-center justify-between font-mono text-[8.5px] text-ink-2'>
        <span>before</span>
        <span className='rounded-full bg-[#e8f7ee] px-1.5 py-0.5 text-[#067647]'>−65%</span>
        <span>after CDN + hashing</span>
      </div>
    </Chrome>
  )
}

function Ai() {
  return (
    <Chrome title='ai web studio'>
      <div className='rounded-[8px] border border-line p-2'>
        <p className='text-[9px] text-ink-2'>Generate a lifestyle shot of this sofa in a sunlit living room…</p>
        <div className='mt-2 flex justify-end'>
          <span className='rounded-full bg-ink px-2 py-0.5 text-[8.5px] font-medium text-paper'>Generate ✦</span>
        </div>
      </div>
      <div className='mt-2 grid grid-cols-3 gap-1.5'>
        {['linear-gradient(135deg,#f6d365,#fda085)', 'linear-gradient(135deg,#a1c4fd,#c2e9fb)', 'linear-gradient(135deg,#d4fc79,#96e6a1)'].map((g) => (
          <span key={g} className='aspect-[4/5] rounded-[6px]' style={{ background: g }} />
        ))}
      </div>
    </Chrome>
  )
}

function Builder() {
  return (
    <Chrome title='arobix · editor'>
      <div className='grid h-full grid-cols-[38px_1fr] gap-2'>
        <div className='space-y-1.5 rounded-[6px] bg-paper-2 p-1.5'>
          {[1, 2, 3, 4, 5].map((i) => (
            <span key={i} className='block h-1.5 rounded-full bg-ink/15' />
          ))}
        </div>
        <div className='rounded-[6px] border border-dashed border-[#5b8cff] p-2'>
          <span className='block h-2.5 w-3/4 rounded-full bg-ink/80' />
          <span className='mt-1.5 block h-1.5 w-1/2 rounded-full bg-ink/15' />
          <div className='mt-2 grid grid-cols-3 gap-1'>
            {[1, 2, 3].map((i) => (
              <span key={i} className='aspect-[4/3] rounded-[4px] bg-paper-2' />
            ))}
          </div>
          <span className='mt-2 inline-block rounded-full bg-[#2f5bd3] px-2 py-0.5 text-[8px] font-medium text-white'>Publish</span>
        </div>
      </div>
    </Chrome>
  )
}

function Ide() {
  return (
    <Editor files={['src', 'server.ts', 'index.ts', 'ai.ts', 'package.json']} active={2} tab='index.ts'>
      <Ln n={1} toks={[[K, 'import '], [V, '{ serve } '], [K, 'from '], [S, "'./server'"]]} />
      <Ln n={2} toks={[]} />
      <Ln n={3} toks={[[C, '// ✦ AI: start a dev server on :3000']]} />
      <Ln n={4} toks={[[F, 'serve'], [V, '({ '], [N, 'port'], [V, ': '], [N, '3000'], [V, ' })']]} />
      <Ln n={5} toks={[]} />
      <div className='mx-2 mt-1.5 rounded-[4px] border border-[#30363d] bg-[#010409] px-2 py-1.5'>
        <p className='text-[8px] uppercase tracking-[0.1em] text-[#9ea7b3]'>Terminal</p>
        <p className='mt-1 text-[#e6edf3]'>
          <span className='text-[#3fb950]'>➜</span> npm run dev
        </p>
        <p className='text-[#7ee787]'>✓ ready on http://localhost:3000</p>
      </div>
    </Editor>
  )
}

const BY_SLUG: Record<string, () => React.ReactElement> = {
  'ag-grid-ssrm-500k-records': Grid,
  'pim-admin-100k-skus': Catalog,
  'php-wordpress-to-nextjs-migration': Migration,
  'crm-kanban-board': Kanban,
  'multi-cart-nextjs-fastapi': Cart,
  'page-load-65-percent-faster': Speed,
  'ai-web-studio': Ai,
  'arobix-design-studio': Builder,
  'flux-ai-code-ide': Ide,
}

export default function CasePreview({ slug, className = '' }: { slug: string; className?: string }) {
  const Preview = BY_SLUG[slug] ?? Grid
  return (
    <div aria-hidden className={`screen h-[188px] ${className}`}>
      <Preview />
    </div>
  )
}
