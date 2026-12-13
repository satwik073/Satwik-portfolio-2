import Link from 'next/link'
import type { CaseStudy } from '@/content/work'

/** Only show a headline number when the metric really is one (e.g. "500K+", "65%"). */
const isNumeric = (v: string) => /^\d/.test(v)

/**
 * Case-study card: the result leads as a big number, then the title, summary and stack.
 * `featured` makes a wider card with a larger title (first item on the home page).
 */
export default function ProjectCover({
  w,
  index,
  headingLevel = 'h3',
  featured = false,
}: {
  w: CaseStudy
  index?: number
  headingLevel?: 'h2' | 'h3'
  featured?: boolean
}) {
  const H = headingLevel
  return (
    <Link href={`/work/${w.slug}`} className={`card reveal group flex h-full flex-col p-7 sm:p-9 ${featured ? 'lg:p-12' : ''}`}>
      <article className={`flex h-full flex-col ${featured ? 'lg:grid lg:grid-cols-[1fr_minmax(0,0.9fr)] lg:gap-14' : ''}`}>
        <div className='flex h-full flex-col'>
          <div className='flex items-start justify-between gap-4'>
            <p className='label'>
              {index !== undefined && <span className='mr-3 text-ink'>{String(index + 1).padStart(2, '0')}</span>}
              {w.kind === 'Work' ? w.org : 'Side project'} · {w.role.split(' · ')[0]}
            </p>
            <span className='arrow-badge' aria-hidden>
              ↗
            </span>
          </div>

          {isNumeric(w.metric.value) && (
            <p className='mt-10'>
              <span
                className={`num block font-semibold leading-none tracking-[-0.06em] ${featured ? 'text-[clamp(4rem,8vw,7rem)]' : 'text-[clamp(3rem,5vw,4.25rem)]'}`}>
                {w.metric.value}
              </span>
              <span className='mt-3 block text-[14px] text-ink-2'>{w.metric.label}</span>
            </p>
          )}

          <div className='mt-auto pt-10'>
            <H
              className={`font-semibold leading-[1.08] tracking-[-0.04em] ${
                featured ? 'max-w-[22ch] text-[clamp(1.9rem,3.2vw,2.9rem)]' : 'text-[clamp(1.45rem,2vw,1.85rem)]'
              }`}>
              {w.title}
            </H>
            <p className={`mt-3 text-[15px] leading-[1.65] text-ink-2 ${featured ? 'max-w-[60ch] text-[16px]' : ''}`}>{w.description}</p>
            {!isNumeric(w.metric.value) && <p className='mt-4 text-[14px] text-ink'>{w.metric.label}</p>}
            <ul className='mt-6 flex flex-wrap gap-1.5' aria-label='Stack'>
              {w.stack.slice(0, featured ? 5 : 3).map((s) => (
                <li key={s} className='chip'>
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        {featured && <GridVisual />}
      </article>
    </Link>
  )
}

/** Decorative data-grid illustration for the featured card (pure CSS, no image request). */
function GridVisual() {
  const rows = [72, 54, 88, 61, 79, 47, 66, 83]
  return (
    <div aria-hidden className='mt-10 hidden overflow-hidden rounded-[14px] border border-line bg-paper lg:mt-0 lg:block'>
      <div className='flex items-center gap-1.5 border-b border-line px-4 py-3'>
        <span className='h-2.5 w-2.5 rounded-full bg-[#ff5f57]' />
        <span className='h-2.5 w-2.5 rounded-full bg-[#febc2e]' />
        <span className='h-2.5 w-2.5 rounded-full bg-[#28c840]' />
        <span className='label ml-3 text-[10.5px]'>rows 1–8 of 500,000 · server-side</span>
      </div>
      <div className='grid grid-cols-[48px_1fr_1fr_88px] border-b border-line bg-paper-2 px-4 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-2'>
        <span>#</span>
        <span>SKU</span>
        <span>Name</span>
        <span className='text-right'>Stock</span>
      </div>
      {rows.map((w, i) => (
        <div
          key={i}
          className={`grid grid-cols-[48px_1fr_1fr_88px] items-center px-4 py-3 ${i ? 'border-t border-line' : ''} ${i === 2 ? 'bg-[color-mix(in_srgb,var(--accent)_8%,transparent)]' : ''}`}>
          <span className='num font-mono text-[11px] text-ink-2'>{String(i + 1).padStart(3, '0')}</span>
          <span className='h-2 rounded-full bg-ink/15' style={{ width: `${w}%` }} />
          <span className='h-2 rounded-full bg-ink/10' style={{ width: `${100 - w / 2}%` }} />
          <span className='ml-auto h-2 w-10 rounded-full bg-ink/20' />
        </div>
      ))}
    </div>
  )
}
