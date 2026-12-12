import Image from 'next/image'
import Link from 'next/link'
import { EDUCATION, LINKS, PROFILE } from '@/content/profile'
import { getRole } from '@/content/roles'

/** Article topic → the role page a reader of that topic is most likely hiring for. */
const ROLE_FOR_TAG: Record<string, string> = {
  FastAPI: 'backend-developer',
  Python: 'backend-developer',
  SQL: 'backend-developer',
  PostgreSQL: 'backend-developer',
  'Next.js': 'nextjs-developer',
  SEO: 'nextjs-developer',
  React: 'frontend-developer',
  'AG Grid': 'frontend-developer',
  Accessibility: 'frontend-developer',
  Prisma: 'full-stack-developer',
  Docker: 'full-stack-developer',
  JavaScript: 'frontend-developer',
}

/** "About the author" — who wrote this and why they're credible (E-E-A-T). */
export default function AuthorBox({ tags = [] }: { tags?: readonly string[] }) {
  const role = getRole(tags.map((t) => ROLE_FOR_TAG[t]).find(Boolean) ?? 'software-engineer')!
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
          <Link href={`/hire/${role.slug}`} className='link text-accent'>
            Hire me as a {role.title} →
          </Link>
        </p>
      </div>
    </aside>
  )
}
