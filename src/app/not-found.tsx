import Link from 'next/link'
import { WORK } from '@/content/work'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <main id='main' className='wrap flex min-h-[80svh] flex-col justify-end pb-10 pt-36'>
      <p className='label'>Error 404</p>
      <h1 className='display mt-6'>
        Lost<span className='serif-i text-accent'>?</span>
      </h1>
      <p className='lede mt-8 max-w-2xl text-ink-2'>That page doesn’t exist — maybe one of these is what you were after.</p>
      <ul className='mt-10 flex flex-wrap gap-3'>
        <li>
          <Link href='/' className='btn btn-solid group'>
            Home <span className='arrow'>↗</span>
          </Link>
        </li>
        {WORK.slice(0, 3).map((w) => (
          <li key={w.slug}>
            <Link href={`/work/${w.slug}`} className='btn group'>
              {w.title} <span className='arrow'>↗</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
