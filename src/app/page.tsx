import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import SectionHead from '@/components/SectionHead'
import WorkIndex from '@/components/WorkIndex'
import Faq from '@/components/Faq'
import DotField from '@/components/DotField'
import LocalTime from '@/components/LocalTime'
import { BIO, EDUCATION, EXPERIENCE, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
import { WORK } from '@/content/work'
import { faqSchema, graph, pageMetadata, publicationSchema, webPageSchema } from '@/lib/seo'

const TITLE = 'Satwik Kanhere — Software Engineer in Bengaluru | Next.js & React'

export const metadata = pageMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: BIO.short,
  path: '/',
  type: 'profile',
})

export const dynamic = 'force-static'

const BOOT = [
  ['ok', 'mount  /profile/satwik-kanhere'],
  ['ok', `locate ${PROFILE.location.city.toLowerCase()}.ka.in  · IST`],
  ['ok', 'load   next.js react typescript fastapi'],
  ['ok', `attach ${PROFILE.company.name.toLowerCase()}  · sde-1`],
  ['ok', 'ready  — open to new roles'],
] as const

const marqueeItems = SKILLS.flatMap((g) => g.items).slice(0, 18)

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/',
            name: TITLE,
            description: BIO.short,
            type: 'ProfilePage',
            crumbs: [{ name: 'Home', path: '/' }],
          }),
          faqSchema,
          publicationSchema
        )}
      />

      <main id='main'>
        {/* ─────────── Hero: the control room ─────────── */}
        <section aria-labelledby='hero-title' className='relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-20'>
          <DotField />

          <div className='wrap relative flex flex-1 flex-col justify-between pb-24 pt-6'>
            {/* top status strip */}
            <div className='fade-in flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2'>
              <span className='flex items-center gap-2'>
                <span className='led' aria-hidden /> sys.status: <span className='text-ink'>online</span>
              </span>
              <span data-scramble>{`${PROFILE.role} // ${PROFILE.location.city}, ${PROFILE.location.country}`}</span>
              <span className='hidden sm:inline'>
                v{new Date().getFullYear()}.{EXPERIENCE.length} · build static
              </span>
            </div>

            <div className='mt-auto grid items-end gap-10 lg:grid-cols-12'>
              <div className='lg:col-span-8'>
                <p className='fade-in font-mono text-[13px] text-accent'>
                  <span className='text-ink-2'>~/</span>hello-world <span className='text-ink-2'>$</span> whoami
                </p>
                <h1
                  id='hero-title'
                  className='display hero-out mt-4 origin-bottom-left'
                  aria-label='Satwik Kanhere — Software Engineer in Bengaluru, India'>
                  <Letters word='Satwik' offset={0} />{' '}
                  <Letters word='Kanhere' offset={6} accentDot />
                </h1>
                <p className='lede fade-in mt-8 max-w-2xl text-ink-2'>{BIO.intro}</p>
                <div className='fade-in mt-8 flex flex-wrap gap-3'>
                  <Link href='/work' className='btn btn-solid group' data-magnetic>
                    View deployments <span className='arrow'>↗</span>
                  </Link>
                  <Link href='/contact' className='btn group' data-magnetic>
                    $ hire satwik <span className='arrow'>↗</span>
                  </Link>
                </div>
              </div>

              {/* live status window */}
              <aside aria-label='Live status' className='panel brackets fade-in lg:col-span-4'>
                <div className='panel-bar'>
                  <span>● satwik@os — status</span>
                  <span>
                    <LocalTime />
                  </span>
                </div>
                <div className='flex items-center gap-4 border-b border-line p-4'>
                  <Image
                    src={PROFILE.photo}
                    alt='Portrait of Satwik Kanhere, software engineer in Bengaluru'
                    width={64}
                    height={64}
                    priority
                    className='h-16 w-16 rounded-xl object-cover grayscale'
                  />
                  <div className='text-[13px] leading-relaxed'>
                    <p className='font-medium'>{PROFILE.jobTitle}</p>
                    <p className='text-ink-2'>
                      @{' '}
                      <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link text-ink'>
                        {PROFILE.company.name}
                      </a>{' '}
                      · {PROFILE.location.city}
                    </p>
                  </div>
                </div>
                <ol className='space-y-1.5 p-4 font-mono text-[12px]' aria-label='Boot log'>
                  {BOOT.map(([s, line], i) => (
                    <li key={line} className='boot-line' style={{ '--i': i } as React.CSSProperties}>
                      <span className='text-accent'>[{s}]</span> {line}
                    </li>
                  ))}
                  <li className='caret pt-1 text-ink-2'>_</li>
                </ol>
              </aside>
            </div>
          </div>

          {/* stack ticker pinned to the bottom of the hero */}
          <section aria-label='Core technologies' className='marquee-wrap absolute inset-x-0 bottom-0 overflow-hidden border-t border-line bg-paper/80 py-3 backdrop-blur'>
            <ul className='marquee font-mono text-[12px] uppercase tracking-[0.16em] text-ink-2'>
              {[...marqueeItems, ...marqueeItems].map((s, i) => (
                <li key={i} aria-hidden={i >= marqueeItems.length} className='flex items-center whitespace-nowrap px-5'>
                  <span className='mr-5 text-accent'>▲</span>
                  {s}
                </li>
              ))}
            </ul>
          </section>
        </section>

        {/* ─────────── Metrics ─────────── */}
        <section aria-label='Impact in numbers' className='wrap mt-24'>
          <dl className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
            {STATS.map((s, i) => (
              <div key={s.label} className='panel reveal'>
                <div className='panel-bar'>
                  <span>metric.{String(i + 1).padStart(2, '0')}</span>
                  <span className='led' aria-hidden />
                </div>
                <div className='p-5 sm:p-6'>
                  <dd className='text-[clamp(2.6rem,5.6vw,5rem)] font-medium leading-none tracking-[-0.06em]'>{s.value}</dd>
                  <dt className='mt-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-2'>{s.label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </section>

        {/* ─────────── Deployments (selected work) ─────────── */}
        <section className='wrap mt-36' aria-labelledby='work'>
          <SectionHead
            index='01'
            label='deployments'
            id='work'
            title={
              <>
                Enterprise software, <span className='serif-i'>shipped</span>.
              </>
            }
          />
          <div className='mt-14'>
            <WorkIndex items={WORK} />
          </div>
          <Link href='/work' className='btn group mt-10' data-magnetic>
            ls ./work --all <span className='arrow'>↗</span>
          </Link>
        </section>

        {/* ─────────── Changelog (experience) ─────────── */}
        <section className='wrap mt-36' aria-labelledby='experience'>
          <SectionHead
            index='02'
            label='changelog'
            id='experience'
            title={
              <>
                Where I’ve <span className='serif-i'>worked</span>.
              </>
            }
          />
          <ol className='relative mt-14 space-y-6 border-l border-line pl-6 sm:pl-10'>
            {EXPERIENCE.map((e, i) => (
              <li key={e.company} className='panel reveal'>
                <span
                  aria-hidden
                  className='absolute -left-[calc(1.5rem+5px)] top-6 h-2.5 w-2.5 rounded-full bg-accent sm:-left-[calc(2.5rem+5px)]'
                />
                <div className='panel-bar'>
                  <span>
                    v{EXPERIENCE.length - i}.0 · {e.dates}
                  </span>
                  <span>{e.location}</span>
                </div>
                <article className='p-6 sm:p-8'>
                  <h3 className='h-sub'>
                    {e.role} <span className='serif-i text-ink-2'>at</span> {e.company}
                  </h3>
                  {e.note && <p className='mt-2 font-mono text-[12px] text-ink-2'>{e.note}</p>}
                  <p className='mt-5 max-w-3xl text-[17px] leading-[1.6] text-ink-2'>{e.summary}</p>
                  <ul className='mt-6 grid gap-3 sm:grid-cols-2'>
                    {e.points.map((p) => (
                      <li key={p} className='flex gap-3 text-[15px] leading-[1.55]'>
                        <span className='mt-0.5 font-mono text-[12px] text-accent' aria-hidden>
                          +
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className='mt-6 flex flex-wrap gap-2' aria-label='Stack'>
                    {e.stack.map((s) => (
                      <li key={s} className='chip'>
                        {s}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </section>

        {/* ─────────── Dependencies (skills) ─────────── */}
        <section className='wrap mt-36' aria-labelledby='skills'>
          <SectionHead
            index='03'
            label='dependencies'
            id='skills'
            title={
              <>
                The <span className='serif-i'>toolkit</span>.
              </>
            }
          />
          <div className='mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3'>
            {SKILLS.map((g) => (
              <div key={g.group} className='panel reveal'>
                <div className='panel-bar'>
                  <h3>{g.group}</h3>
                  <span>{g.items.length} pkgs</span>
                </div>
                <ul className='space-y-1 p-6'>
                  {g.items.map((s) => (
                    <li key={s} className='flex items-baseline justify-between gap-4 text-[clamp(1.1rem,1.7vw,1.4rem)] font-medium tracking-[-0.02em]'>
                      {s}
                      <span className='font-mono text-[11px] font-normal text-accent' aria-hidden>
                        ✓
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────── Education & research ─────────── */}
        <section className='wrap mt-36' aria-labelledby='education'>
          <SectionHead
            index='04'
            label='education & research'
            id='education'
            title={
              <>
                Foundations, <span className='serif-i'>published</span>.
              </>
            }
          />
          <div className='mt-14 grid gap-3 lg:grid-cols-2'>
            <article className='panel reveal'>
              <div className='panel-bar'>
                <span>edu · {EDUCATION.dates}</span>
                <span>{EDUCATION.location}</span>
              </div>
              <div className='p-8'>
                <h3 className='h-sub'>{EDUCATION.degree}</h3>
                <p className='mt-3 text-[16px] text-ink-2'>{EDUCATION.school}</p>
                <p className='mt-10 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.05em]'>
                  9.41<span className='font-mono text-[0.3em] tracking-normal text-ink-2'> / 10 CGPA</span>
                </p>
              </div>
            </article>
            <a
              href={PUBLICATION.url}
              target='_blank'
              rel='noopener'
              className='reveal group flex flex-col justify-between rounded-2xl bg-accent p-8 text-accent-ink'>
              <p className='font-mono text-[11px] uppercase tracking-[0.14em]'>
                {PUBLICATION.venue} · {PUBLICATION.year}
              </p>
              <h3 className='mt-6 text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-[1.08] tracking-[-0.03em]'>
                “{PUBLICATION.title}”
              </h3>
              <p className='mt-10 font-mono text-[13px]'>
                open springer.com <span className='arrow'>↗</span>
              </p>
            </a>
          </div>
        </section>

        {/* ─────────── Hiring band ─────────── */}
        <section aria-label='Open to new roles' className='cta-band mt-36 bg-accent text-accent-ink'>
          <Link href='/contact' className='marquee-wrap group block overflow-hidden py-8 sm:py-12'>
            <span className='marquee'>
              {[0, 1].map((k) => (
                <span key={k} aria-hidden={k === 1} className='flex shrink-0 items-center'>
                  {['Open to new roles', 'Software Engineer', 'Bengaluru · Remote', 'Let’s build something'].map((t) => (
                    <span key={t} className='flex items-center whitespace-nowrap px-8 text-[clamp(2.5rem,7vw,6.5rem)] font-medium tracking-[-0.05em]'>
                      {t}
                      <span className='ml-16 font-mono text-[0.5em]'>▲</span>
                    </span>
                  ))}
                </span>
              ))}
            </span>
          </Link>
        </section>

        {/* ─────────── FAQ (man page) ─────────── */}
        <section className='wrap mt-36' aria-labelledby='faq'>
          <SectionHead
            index='05'
            label='man satwik'
            id='faq'
            title={
              <>
                Quick <span className='serif-i'>answers</span>.
              </>
            }
          />
          <div className='mt-14'>
            <Faq />
          </div>
        </section>
      </main>
    </>
  )
}

/** Splits a word into letters that rise in sequence; screen readers get the h1 aria-label instead. */
function Letters({ word, offset, accentDot }: { word: string; offset: number; accentDot?: boolean }) {
  return (
    <span className='char-line' aria-hidden>
      {word.split('').map((c, i) => (
        <span key={i} className='char' style={{ '--i': offset + i } as React.CSSProperties}>
          {c}
        </span>
      ))}
      {accentDot && (
        <span className='char text-accent' style={{ '--i': offset + word.length } as React.CSSProperties}>
          .
        </span>
      )}
    </span>
  )
}
