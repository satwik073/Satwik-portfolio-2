import Link from 'next/link'
import type { CaseStudy } from '@/content/work'

/** Typographic project index — every row is a crawlable link to its own case study. */
export default function WorkIndex({ items, headingLevel = 'h3' }: { items: readonly CaseStudy[]; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <ol className='border-b border-line'>
      {items.map((w, i) => (
        <li key={w.slug} className='reveal border-t border-line'>
          <Link
            href={`/work/${w.slug}`}
            className='row-fill group -mx-4 grid grid-cols-12 items-baseline gap-x-4 gap-y-2 px-4 py-6 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10 lg:py-8'>
            <span className='col-span-2 font-mono text-[12px] text-ink-2 sm:col-span-1'>{String(i + 1).padStart(2, '0')}</span>
            <H className='col-span-10 text-[clamp(1.5rem,3.6vw,3.25rem)] font-medium leading-[1] tracking-[-0.04em] sm:col-span-6'>
              {w.title}
            </H>
            <p className='col-span-10 col-start-3 text-[14px] text-ink-2 sm:col-span-3 sm:col-start-auto'>
              {w.kind} · {w.org}
              <span className='block font-mono text-[12px]'>{w.stack.slice(0, 3).join(' · ')}</span>
            </p>
            <span className='col-span-12 hidden text-right sm:col-span-2 sm:block'>
              <span className='font-mono text-[13px]'>{w.metric.value}</span>
              <span className='arrow ml-3 text-[22px]'>↗</span>
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
