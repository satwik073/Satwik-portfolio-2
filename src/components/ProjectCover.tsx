import Link from 'next/link'
import type { CaseStudy } from '@/content/work'
import CasePreview from './CasePreview'

/** Only show a headline number when the metric really is one (e.g. "500K+", "65%"). */
const isNumeric = (v: string) => /^\d/.test(v)

/**
 * Case-study card: a grey tile holding a small UI preview, then a mark, the
 * title, a one-line summary and the result.
 */
export default function ProjectCover({ w, headingLevel = 'h3' }: { w: CaseStudy; index?: number; headingLevel?: 'h2' | 'h3'; featured?: boolean }) {
  const H = headingLevel
  return (
    <Link href={`/work/${w.slug}`} className='group block'>
      <article>
        <div className='tile overflow-hidden px-6 pt-6 sm:px-8 sm:pt-8'>
          <CasePreview slug={w.slug} className='rounded-b-none' />
        </div>
        <div className='mt-4 flex gap-3'>
          <span
            aria-hidden
            className={`mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-[13px] font-bold ${
              w.kind === 'Work' ? 'bg-ink text-paper' : 'bg-paper-2 text-ink ring-1 ring-line'
            }`}>
            {w.org.charAt(0)}
          </span>
          <div className='min-w-0'>
            <H className='text-[15.5px] font-semibold leading-snug tracking-[-0.02em] text-ink'>{w.title}</H>
            <p className='mt-0.5 line-clamp-2 text-[13.5px] leading-[1.5] text-ink-2'>{w.description}</p>
            <p className='mt-2 text-[13px] text-ink'>
              {isNumeric(w.metric.value) && <span className='mr-1.5 font-semibold'>{w.metric.value}</span>}
              <span className='text-ink-2'>{w.metric.label}</span>
            </p>
          </div>
        </div>
      </article>
    </Link>
  )
}
