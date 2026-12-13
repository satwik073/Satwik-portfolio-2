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

function Migration() {
  return (
    <Chrome title='app/products/page.tsx'>
      <div className='space-y-[5px] font-mono text-[9px] leading-none'>
        <p className='rounded-[3px] bg-[#ffecec] px-1.5 py-1 text-[#b42318]'>- &lt;?php get_template_part(&apos;loop&apos;) ?&gt;</p>
        <p className='rounded-[3px] bg-[#ffecec] px-1.5 py-1 text-[#b42318]'>- &lt;?php wp_footer(); ?&gt;</p>
        <p className='rounded-[3px] bg-[#e8f7ee] px-1.5 py-1 text-[#067647]'>+ export default async function Page() {'{'}</p>
        <p className='rounded-[3px] bg-[#e8f7ee] px-1.5 py-1 text-[#067647]'>+ &nbsp;&nbsp;const items = await getProducts()</p>
        <p className='rounded-[3px] bg-[#e8f7ee] px-1.5 py-1 text-[#067647]'>+ &nbsp;&nbsp;return &lt;ProductGrid items={'{items}'} /&gt;</p>
        <p className='rounded-[3px] bg-[#e8f7ee] px-1.5 py-1 text-[#067647]'>+ {'}'}</p>
      </div>
    </Chrome>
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
    <div className='flex h-full flex-col bg-[#0d1117] text-[#c9d1d9]'>
      <div className='flex items-center gap-1.5 border-b border-white/10 px-3 py-2'>
        <span className='h-2 w-2 rounded-full bg-[#ff5f57]' />
        <span className='h-2 w-2 rounded-full bg-[#febc2e]' />
        <span className='h-2 w-2 rounded-full bg-[#28c840]' />
        <span className='ml-2 font-mono text-[9.5px] text-[#a5aeb8]'>flux · index.ts</span>
      </div>
      <div className='space-y-[5px] p-3 font-mono text-[9px] leading-none'>
        <p>
          <span className='text-[#ff7b72]'>import</span> {'{ serve }'} <span className='text-[#ff7b72]'>from</span> <span className='text-[#a5d6ff]'>&apos;./server&apos;</span>
        </p>
        <p className='text-[#8b949e]'>{'// ✦ AI: start a dev server on :3000'}</p>
        <p>
          <span className='text-[#d2a8ff]'>serve</span>({'{'} port: <span className='text-[#79c0ff]'>3000</span> {'}'})
        </p>
        <p className='mt-2 rounded-[3px] bg-white/5 px-1.5 py-1 text-[#7ee787]'>$ ready on http://localhost:3000</p>
      </div>
    </div>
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
