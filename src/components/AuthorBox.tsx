import Image from 'next/image'
import Link from 'next/link'
import { EDUCATION, LINKS, PROFILE } from '@/content/profile'

/** "About the author" — who wrote this and why they're credible (E-E-A-T). */
export default function AuthorBox() {
  return (
    <aside aria-label='About the author' className='card mx-auto mt-16 flex max-w-[760px] flex-col gap-5 p-7 sm:flex-row sm:items-start'>
      <div className='relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-line'>
        <Image src={PROFILE.photo} alt='Satwik Kanhere' fill sizes='64px' className='object-cover' />
      </div>
      <div>
        <p className='label'>About the author</p>
        <p className='mt-2 text-[18px] text-ink'>
          <Link href='/about' rel='author' className='link'>
            {PROFILE.name}
          </Link>
        </p>
        <p className='mt-1 text-[15px] leading-[1.65] text-ink-2'>
          {PROFILE.jobTitle} at {PROFILE.company.name} in {PROFILE.location.city}, with {PROFILE.yearsExperience} years building
          production web apps in {PROFILE.headline}. Built a PIM for 100K+ SKU catalogs and Ag-Grid workflows for 500K+
          records. {EDUCATION.degree}, {EDUCATION.short}; Springer-published author.
        </p>
        <p className='mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px]'>
          <Link href='/work' className='link text-ink'>
            Case studies
          </Link>
          <a href={LINKS.linkedin} target='_blank' rel='noopener me' className='link text-ink'>
            LinkedIn
          </a>
          <a href={LINKS.github} target='_blank' rel='noopener me' className='link text-ink'>
            GitHub
          </a>
          <Link href='/hire' className='link text-accent'>
            Hire me →
          </Link>
        </p>
      </div>
    </aside>
  )
}
