import { FAQ } from '@/content/profile'

/** Native <details>: answers are in the HTML (crawlable) and open without JavaScript. */
export default function Faq() {
  return (
    <div className='border-b border-line'>
      {FAQ.map((f) => (
        <details key={f.q} className='reveal group border-t border-line'>
          <summary className='flex cursor-pointer list-none items-baseline justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden'>
            <h3 className='text-[clamp(1.2rem,2.4vw,1.9rem)] font-medium tracking-[-0.03em]'>{f.q}</h3>
            <span aria-hidden className='font-mono text-[20px] text-accent transition-transform duration-500 group-open:rotate-45'>
              +
            </span>
          </summary>
          <p className='max-w-3xl pb-8 text-[17px] leading-[1.65] text-ink-2'>{f.a}</p>
        </details>
      ))}
    </div>
  )
}
