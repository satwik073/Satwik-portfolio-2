import Link from 'next/link'
import { LINKS, NAV, PROFILE } from '@/content/profile'
import { WORK } from '@/content/work'
import { FEATURED_POSTS, PUBLISHED_POSTS } from '@/content/writing'
import { TOPIC_HUBS, postsForTag } from '@/content/writing-utils'
import { ICONS } from './icons'
import CasePreview from './CasePreview'
import ThemePicker from './ThemePicker'
import A11yMenu from './A11yMenu'

const AT_WORK = WORK.filter((w) => w.kind === 'Work').slice(0, 6)
const SIDE = WORK.filter((w) => w.kind === 'Side project')
const FEATURED_CASE = WORK[0]
const TOPICS = [...TOPIC_HUBS].sort((a, b) => postsForTag(b.tag).length - postsForTag(a.tag).length).slice(0, 8)

/**
 * Top bar with CSS-only mega menus (hover or keyboard focus opens them — no
 * client JavaScript). On mobile a native <details> menu takes over.
 */
export default function Header() {
  return (
    <header className='sticky top-0 z-50 bg-paper/85 backdrop-blur-xl'>
      <div className='shell relative flex h-16 items-center justify-between gap-4'>
        <div className='flex items-center gap-7'>
          <Link href='/' aria-label={`${PROFILE.name} — home`} className='flex items-center gap-2.5'>
            <span aria-hidden className='inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-ink text-[12px] font-bold tracking-[-0.02em] text-paper'>
              SK
            </span>
            <span className='whitespace-nowrap text-[15.5px] font-semibold tracking-[-0.03em]'>{PROFILE.name}</span>
          </Link>

          <nav aria-label='Primary' className='hidden md:block'>
            <ul className='flex items-center gap-1 text-[14.5px] font-medium'>
              {/* Work */}
              <li className='mega'>
                <Trigger href='/work' label='Work' />
                <Panel>
                  <div className='grid gap-8 lg:grid-cols-[1fr_1fr_300px]'>
                    <Column title='At WizCommerce'>
                      {AT_WORK.map((w) => (
                        <MenuItem key={w.slug} href={`/work/${w.slug}`} mark={w.org.charAt(0)} dark title={w.title} sub={`${w.metric.value} ${w.metric.label}`} />
                      ))}
                    </Column>
                    <Column title='Side projects'>
                      {SIDE.map((w) => (
                        <MenuItem key={w.slug} href={`/work/${w.slug}`} mark={w.org.charAt(0)} title={w.title} sub={w.metric.label} />
                      ))}
                      <li className='mt-3 border-t border-line pt-4'>
                        <Link href='/work' className='group flex items-center justify-between rounded-[12px] px-3 py-2 text-[14px] font-medium hover:bg-paper-2'>
                          All {WORK.length} case studies <span className='arrow'>→</span>
                        </Link>
                      </li>
                    </Column>
                    <Link href={`/work/${FEATURED_CASE.slug}`} className='group hidden flex-col rounded-[18px] bg-paper-2 p-4 lg:flex'>
                      <CasePreview slug={FEATURED_CASE.slug} className='h-[150px]' />
                      <span className='mt-4 text-[12px] text-ink-2'>Featured case study</span>
                      <span className='mt-1 text-[15px] font-semibold leading-snug tracking-[-0.02em]'>{FEATURED_CASE.title}</span>
                      <span className='mt-auto pt-3 text-[13px] text-ink-2'>
                        Read the case study <span className='arrow text-ink'>→</span>
                      </span>
                    </Link>
                  </div>
                </Panel>
              </li>

              {/* Writing */}
              <li className='mega'>
                <Trigger href='/writing' label='Writing' />
                <Panel>
                  <div className='grid gap-8 lg:grid-cols-[1.4fr_1fr_260px]'>
                    <Column title='Featured articles'>
                      {FEATURED_POSTS.slice(0, 5).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/writing/${p.slug}`} className='block rounded-[12px] px-3 py-2.5 transition-colors hover:bg-paper-2'>
                            <span className='line-clamp-1 block text-[14px] font-medium text-ink'>{p.title}</span>
                            <span className='mt-0.5 block text-[12.5px] text-ink-2'>{p.tags.slice(0, 2).join(' · ')}</span>
                          </Link>
                        </li>
                      ))}
                    </Column>
                    <Column title='Topics'>
                      <li>
                        <ul className='flex flex-wrap gap-1.5 px-3 pt-1'>
                          {TOPICS.map((t) => (
                            <li key={t.slug}>
                              <Link href={`/writing/topic/${t.slug}`} className='inline-flex rounded-full border border-line px-3 py-1.5 text-[13px] text-ink transition-colors hover:border-ink'>
                                {t.tag}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    </Column>
                    <Link href='/writing' className='group hidden flex-col justify-between rounded-[18px] bg-ink p-6 text-paper lg:flex'>
                      <span className='text-[13px] opacity-80'>Engineering notes</span>
                      <span>
                        <span className='num block text-[44px] font-semibold leading-none tracking-[-0.05em]'>{PUBLISHED_POSTS.length}</span>
                        <span className='mt-2 block text-[14px] opacity-85'>in-depth articles on Next.js, React, Ag-Grid and more</span>
                      </span>
                      <span className='text-[14px] font-medium'>
                        Browse all <span className='arrow'>→</span>
                      </span>
                    </Link>
                  </div>
                </Panel>
              </li>

              {NAV.filter((n) => !['/work', '/writing', '/contact'].includes(n.href)).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='inline-flex h-9 items-center rounded-full px-3 text-ink/75 transition-colors duration-300 hover:bg-paper-2 hover:text-ink'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className='flex items-center gap-1'>
          <a
            href={LINKS.github}
            target='_blank'
            rel='noopener me'
            aria-label='GitHub'
            className='hidden h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-paper-2 lg:grid'>
            <svg width='17' height='17' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
              <path d={ICONS.github} />
            </svg>
          </a>
          <a
            href={LINKS.linkedin}
            target='_blank'
            rel='noopener me'
            aria-label='LinkedIn'
            className='hidden h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-paper-2 lg:grid'>
            <svg width='16' height='16' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
              <path d={ICONS.linkedin} />
            </svg>
          </a>
          <span aria-hidden className='mx-2 hidden h-5 w-px bg-line lg:block' />
          <A11yMenu />
          <ThemePicker />
          <Link href='/hire' className='pill pill-solid ml-1 hidden h-9 px-4 text-[14px] sm:inline-flex'>
            Hire me
          </Link>

          {/* Mobile: native <details> menu — works with zero JavaScript */}
          <details className='group relative md:hidden'>
            <summary className='flex h-9 cursor-pointer list-none items-center rounded-full bg-paper-2 px-4 text-[14px] font-medium [&::-webkit-details-marker]:hidden'>
              <span className='group-open:hidden'>Menu</span>
              <span className='hidden group-open:inline'>Close</span>
            </summary>
            <div className='absolute right-0 top-12 max-h-[75svh] w-[min(88vw,340px)] overflow-y-auto rounded-[20px] border border-line bg-paper p-2 shadow-xl'>
              <ul>
                {[...NAV, { label: 'Hire me', href: '/hire' }].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className='block rounded-[12px] px-4 py-3 text-[16px] font-medium hover:bg-paper-2'>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className='mt-2 border-t border-line px-4 pb-1 pt-4 text-[12px] text-ink-2'>Popular case studies</p>
              <ul>
                {WORK.slice(0, 4).map((w) => (
                  <li key={w.slug}>
                    <Link href={`/work/${w.slug}`} className='block rounded-[12px] px-4 py-2.5 text-[14px] hover:bg-paper-2'>
                      {w.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </div>
      </div>
    </header>
  )
}

function Trigger({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className='mega-trigger inline-flex h-9 items-center gap-1 rounded-full px-3 text-ink/75 transition-colors duration-300 hover:bg-paper-2 hover:text-ink'>
      {label}
      <svg aria-hidden width='10' height='10' viewBox='0 0 10 10' className='mega-chevron mt-px opacity-60 transition-transform duration-300'>
        <path d='M2 3.5 5 6.5 8 3.5' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
      </svg>
    </Link>
  )
}

/** Full-width dropdown, positioned against the header row; opened by CSS (.mega:hover / :focus-within). */
function Panel({ children }: { children: React.ReactNode }) {
  return (
    <div className='mega-panel absolute inset-x-5 top-full pt-2 sm:inset-x-8'>
      <div className='rounded-[24px] border border-line bg-paper p-5 shadow-[0_30px_70px_-30px_rgb(16_24_40/0.35)] sm:p-6'>{children}</div>
    </div>
  )
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className='px-3 text-[12px] font-medium text-ink-2'>{title}</p>
      <ul className='mt-2'>{children}</ul>
    </div>
  )
}

function MenuItem({ href, mark, dark, title, sub }: { href: string; mark: string; dark?: boolean; title: string; sub: string }) {
  return (
    <li>
      <Link href={href} className='flex items-start gap-3 rounded-[12px] px-3 py-2.5 transition-colors hover:bg-paper-2'>
        <span
          aria-hidden
          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] text-[12px] font-bold ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink ring-1 ring-line'}`}>
          {mark}
        </span>
        <span className='min-w-0'>
          <span className='block truncate text-[14px] font-medium text-ink'>{title}</span>
          <span className='block truncate text-[12.5px] text-ink-2'>{sub}</span>
        </span>
      </Link>
    </li>
  )
}
