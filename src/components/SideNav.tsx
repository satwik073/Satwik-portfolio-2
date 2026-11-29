'use client'

import { useEffect, useState } from 'react'

/** Section menu for the sticky side panel; the line grows next to the section you're reading. */
export default function SideNav({ items }: { items: readonly { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )
    items.forEach((i) => {
      const el = document.getElementById(i.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [items])

  return (
    <nav aria-label='Sections'>
      <ol className='space-y-1'>
        {items.map((it) => {
          const on = active === it.id
          return (
            <li key={it.id}>
              <a href={`#${it.id}`} className='group flex items-center gap-4 py-1.5 text-[13px] uppercase tracking-[0.12em]' aria-current={on ? 'true' : undefined}>
                                <span
                  aria-hidden
                  className={`h-px bg-current transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    on ? 'w-16 text-ink' : 'w-6 text-ink-2 group-hover:w-12 group-hover:text-ink'
                  }`}
                />
                <span className={`transition-colors duration-500 ${on ? 'text-ink' : 'text-ink-2 group-hover:text-ink'}`}>{it.label}</span>
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
