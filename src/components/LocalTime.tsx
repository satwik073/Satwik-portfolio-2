'use client'

import { useEffect, useState } from 'react'

const fmt = () =>
  new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(new Date())

/** Live Bengaluru time. Renders "IST" on the server so HTML is stable for crawlers. */
export default function LocalTime() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(fmt())
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [])

  return <time suppressHydrationWarning>{time ? `${time} IST` : 'IST'}</time>
}
