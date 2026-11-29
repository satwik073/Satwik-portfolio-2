export default function SectionHead({
  index,
  label,
  title,
  id,
}: {
  index: string
  label: string
  title: React.ReactNode
  id: string
}) {
  return (
    <div className='reveal grid gap-6 border-t border-line pt-6 lg:grid-cols-12'>
      <p className='font-mono text-[12px] uppercase tracking-[0.14em] text-ink-2 lg:col-span-3'>
        <span className='text-accent'>[{index}]</span> <span data-scramble>{`./${label.replace(/\s+/g, '_')}`}</span>
      </p>
      <h2 id={id} className='h-section lg:col-span-9'>
        {title}
      </h2>
    </div>
  )
}
