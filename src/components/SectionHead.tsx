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
      <p className='label lg:col-span-3'>
        <span className='text-accent'>{index}</span> — {label}
      </p>
      <h2 id={id} className='h-section lg:col-span-9'>
        {title}
      </h2>
    </div>
  )
}
