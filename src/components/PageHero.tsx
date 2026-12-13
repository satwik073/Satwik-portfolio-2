/** Centred page header: small grey pill, heavy headline, grey lede and actions. */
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
    <section className='wrap pb-14 pt-14 text-center sm:pb-20 sm:pt-24'>
      {eyebrow && <p className='fade-in inline-flex rounded-full bg-paper-2 px-3.5 py-1 text-[13px] font-medium text-ink'>{eyebrow}</p>}
      <h1 className='display fade-in mx-auto mt-6 max-w-[18ch] text-balance'>{title}</h1>
      {lede && <p className='lede fade-in mx-auto mt-5 max-w-[58ch]'>{lede}</p>}
      {children && <div className='fade-in mt-8 flex flex-wrap justify-center gap-2.5'>{children}</div>}
    </section>
  )
}
