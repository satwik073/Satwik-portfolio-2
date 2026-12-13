import Haze from './Haze'

/**
 * Editorial page header: mono eyebrow, oversized title, then a strong rule with
 * the lede on the left and actions on the right.
 */
export default function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  lede?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className='relative isolate overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44'>
      <Haze from='top' className='inset-0 opacity-80' />
      <div className='wrap'>
        {eyebrow && <p className='label fade-in'>{eyebrow}</p>}
        <h1 className='display fade-in mt-6 max-w-[18ch] text-balance'>{title}</h1>
        {(lede || children) && (
          <div className='fade-in rule mt-12 grid gap-8 pt-8 lg:grid-cols-12'>
            {lede && <p className='lede lg:col-span-7'>{lede}</p>}
            {children && <div className='flex flex-wrap gap-3 lg:col-span-5 lg:justify-end lg:self-start'>{children}</div>}
          </div>
        )}
      </div>
    </section>
  )
}
