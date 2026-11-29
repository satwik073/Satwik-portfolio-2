import Link from 'next/link'
import type { CaseStudy } from '@/content/work'

/** Only show a headline number when the metric really is one (e.g. "500K+", "65%"). */
const isNumeric = (v: string) => /^\d/.test(v)

/** Structured case-study card: context, title, summary, result and stack. */
export default function ProjectCover({ w, headingLevel = 'h3' }: { w: CaseStudy; index?: number; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <Link href={`/work/${w.slug}`} className='card reveal group flex h-full flex-col p-7 sm:p-8'>
      <article className='flex h-full flex-col'>
        <div className='flex items-center justify-between text-[13px] text-ink-2'>
          <span>
            {w.kind === 'Work' ? w.org : 'Side project'} · {w.role.split(' · ')[0]}
          </span>
          <span className='arrow text-ink-2 group-hover:text-ink'>↗</span>
        </div>

        <H className='mt-6 font-serif text-[clamp(1.6rem,2.2vw,2rem)] leading-[1.12] tracking-[-0.01em]'>{w.title}</H>
        <p className='mb-8 mt-3 text-[15px] leading-[1.65] text-ink-2'>{w.description}</p>

        <div className='mt-auto border-t border-line pt-5'>
          {isNumeric(w.metric.value) ? (
            <p>
              <span className='font-serif text-[2rem] leading-none'>{w.metric.value}</span>
              <span className='ml-2 text-[13px] text-ink-2'>{w.metric.label}</span>
            </p>
          ) : (
            <p className='text-[13px] text-ink-2'>{w.metric.label}</p>
          )}
          <ul className='mt-4 flex flex-wrap gap-1.5' aria-label='Stack'>
            {w.stack.slice(0, 3).map((s) => (
              <li key={s} className='chip'>
                {s}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Link>
  )
}
