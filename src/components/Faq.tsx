import { FAQ } from '@/content/profile'

/** Native <details>: answers are in the HTML (crawlable) and open without JavaScript. */
export default function Faq() {
  return (
    <div className='border-b border-line'>
      {FAQ.map((f) => (
        <details key={f.q} className='reveal group border-t border-line'>
          <summary className='flex cursor-pointer list-none items-baseline justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden'>
            <h3 className='text-[17px] font-normal text-ink'>{f.q}</h3>
            <span aria-hidden className='text-[20px] font-light text-ink-2 transition-transform duration-300 group-open:rotate-45'>
              +
            </span>
          </summary>
          <p className='max-w-3xl pb-6 text-[15px] leading-[1.7] text-ink-2'>{f.a}</p>
        </details>
      ))}
    </div>
  )
}
