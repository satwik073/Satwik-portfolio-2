import Haze from './Haze'

/** Centred page header over a soft sky — the same atmosphere as the footer. */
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
    <section className='relative isolate overflow-hidden pb-20 pt-40 sm:pb-24 sm:pt-44'>
      <Haze from='top' className='inset-0' />
      <div className='wrap flex flex-col items-center text-center'>
        {eyebrow && <p className='label fade-in'>{eyebrow}</p>}
        <h1 className='display fade-in mt-5 max-w-4xl'>{title}</h1>
        {lede && <p className='lede fade-in mt-6 max-w-2xl'>{lede}</p>}
        {children && <div className='fade-in mt-9 flex flex-wrap justify-center gap-3'>{children}</div>}
      </div>
    </section>
  )
}
