import Link from 'next/link'
import type { CaseStudy } from '@/content/work'

/** Deployment list — every row is a crawlable link to its own case study. */
export default function WorkIndex({ items, headingLevel = 'h3' }: { items: readonly CaseStudy[]; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <div className='panel'>
      <div className='panel-bar'>
        <span>service</span>
        <span className='hidden sm:inline'>org / stack</span>
        <span>result</span>
      </div>
      <ol>
        {items.map((w, i) => (
          <li key={w.slug} className='reveal border-t border-line first:border-t-0'>
            <Link
              href={`/work/${w.slug}`}
              data-cursor='view'
              data-cursor-title={w.description}
              data-cursor-metric={w.metric.value}
              data-cursor-meta={`${w.org} · ${w.metric.label}`}
              className='row-fill group grid grid-cols-12 items-center gap-x-4 gap-y-2 px-4 py-5 sm:px-6 lg:py-7'>
              <span className='col-span-2 flex items-center gap-2 font-mono text-[12px] text-ink-2 sm:col-span-1'>
                <span className='led scale-75' aria-hidden />
                {String(i + 1).padStart(2, '0')}
              </span>
              <H className='col-span-10 text-[clamp(1.4rem,3.2vw,2.9rem)] font-medium leading-[1] tracking-[-0.04em] sm:col-span-6'>
                {w.title}
              </H>
              <p className='col-span-10 col-start-3 font-mono text-[12px] text-ink-2 sm:col-span-3 sm:col-start-auto'>
                {w.kind === 'Work' ? w.org : 'side-project'}
                <span className='block'>{w.stack.slice(0, 3).join(' · ')}</span>
              </p>
              <span className='col-span-12 hidden items-center justify-end gap-3 sm:col-span-2 sm:flex'>
                <span className='font-mono text-[13px]'>{w.metric.value}</span>
                <span className='arrow text-[22px]'>↗</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
