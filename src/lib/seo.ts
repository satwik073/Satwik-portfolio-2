import { ROLES } from '@/content/roles'
import type { Metadata } from 'next'
import {
  BIO,
  CONTENT_DATES,
  INSTAGRAM_URL,
  EDUCATION,
  EXPERIENCE,
  FAQ,
  LINKS,
  PROFILE,
  PUBLICATION,
  SITE_URL,
  SKILLS,
  absoluteUrl,
} from '@/content/profile'
import type { CaseStudy } from '@/content/work'
import type { Post } from '@/content/writing'

export const GOOGLE_SITE_VERIFICATION = 'bJZ1VDoftPbrcFtzdlTF5ffCR0lLUjqOJH6IRxw8qQw'

const PERSON_ID = `${SITE_URL}/#person`
const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * Per-page metadata. Every page gets its own title, description and canonical
 * URL — duplicate titles/descriptions are the most common reason a personal
 * site only ranks for its homepage.
 */
/**
 * Google wants schema dates as full ISO 8601 date-times with a timezone
 * ("2025-01-01T00:00:00+05:30"), not bare dates — bare dates are flagged
 * as "Invalid datetime value" in Search Console.
 */
export const isoDateTime = (d: string) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+05:30` : d)

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = 'website',
  image = '/opengraph-image',
}: {
  title: string
  description: string
  path: string
  absoluteTitle?: boolean
  type?: 'website' | 'profile' | 'article'
  /** Share card path; defaults to the site-wide generated card. */
  image?: string
}): Metadata {
  const url = absoluteUrl(path)
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    // One English page for every country: hreflang 'en' + 'x-default' says this is not India-only.
    alternates: { canonical: url, languages: { en: url, 'x-default': url } },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: PROFILE.name,
      locale: 'en_US',
      images: [{ url: image, width: 1200, height: 630, alt: `${PROFILE.name} — Software Engineer in Bengaluru` }],
      ...(type === 'profile' && {
        firstName: PROFILE.givenName,
        lastName: PROFILE.familyName,
        username: 'satwikkanhere',
      }),
    },
    twitter: { card: 'summary_large_image', title, description, creator: '@satwikkanhere', images: [image] },
  }
}

const allSkills: string[] = SKILLS.flatMap((g) => [...g.items])

const KNOWN_ENTITIES: [string, string][] = [
  ['Next.js', 'https://en.wikipedia.org/wiki/Next.js'],
  ['React', 'https://en.wikipedia.org/wiki/React_(software)'],
  ['TypeScript', 'https://en.wikipedia.org/wiki/TypeScript'],
  ['JavaScript (ES6+)', 'https://en.wikipedia.org/wiki/JavaScript'],
  ['Node.js', 'https://en.wikipedia.org/wiki/Node.js'],
  ['FastAPI', 'https://en.wikipedia.org/wiki/FastAPI'],
  ['PostgreSQL', 'https://en.wikipedia.org/wiki/PostgreSQL'],
  ['MongoDB', 'https://en.wikipedia.org/wiki/MongoDB'],
  ['Docker', 'https://en.wikipedia.org/wiki/Docker_(software)'],
  ['GCP', 'https://en.wikipedia.org/wiki/Google_Cloud_Platform'],
  ['Tailwind CSS', 'https://en.wikipedia.org/wiki/Tailwind_CSS'],
]

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: PROFILE.name,
  givenName: PROFILE.givenName,
  familyName: PROFILE.familyName,
  alternateName: PROFILE.alternateNames,
  url: SITE_URL,
  image: {
    '@type': 'ImageObject',
    url: absoluteUrl(PROFILE.photo),
    width: 256,
    height: 256,
    caption: `${PROFILE.name}, ${PROFILE.role} in ${PROFILE.location.city}`,
  },
  mainEntityOfPage: { '@id': `${absoluteUrl('/')}#webpage` },
  email: `mailto:${PROFILE.email}`,
  telephone: PROFILE.phone.replace(/\s/g, ''),
  jobTitle: PROFILE.jobTitle,
  description: BIO.long[0],
  disambiguatingDescription: BIO.short,
  worksFor: {
    '@type': 'Organization',
    name: PROFILE.company.name,
    legalName: PROFILE.company.legalName,
    url: PROFILE.company.url,
  },
  homeLocation: {
    '@type': 'Place',
    name: `${PROFILE.location.city}, ${PROFILE.location.country}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: PROFILE.location.city,
      addressRegion: PROFILE.location.region,
      addressCountry: PROFILE.location.countryCode,
    },
    geo: { '@type': 'GeoCoordinates', latitude: PROFILE.location.lat, longitude: PROFILE.location.lng },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: PROFILE.location.city,
    addressRegion: PROFILE.location.region,
    addressCountry: PROFILE.location.countryCode,
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: PROFILE.role,
    alternateName: [...new Set(ROLES.flatMap((r) => [r.title, ...r.aliases]))],
    occupationLocation: { '@type': 'City', name: PROFILE.location.city },
    skills: allSkills.join(', '),
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: EDUCATION.school,
    alternateName: EDUCATION.short,
    url: EDUCATION.url,
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    name: EDUCATION.degree,
    credentialCategory: 'degree',
    recognizedBy: { '@type': 'CollegeOrUniversity', name: EDUCATION.school },
  },
  // Core skills linked to well-known entities so search engines can disambiguate them.
  knowsAbout: [
    ...KNOWN_ENTITIES.map(([name, sameAs]) => ({ '@type': 'Thing', name, sameAs })),
    ...allSkills.filter((s) => !KNOWN_ENTITIES.some(([n]) => n === s)),
  ],
  knowsLanguage: ['English', 'Hindi'],
  nationality: { '@type': 'Country', name: 'India' },
  sameAs: [LINKS.linkedin, LINKS.github, LINKS.x, ...(INSTAGRAM_URL ? [INSTAGRAM_URL] : [])],
}

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: PROFILE.name,
  alternateName: [`${PROFILE.name} Portfolio`, 'Satvik Kanhere', 'Satwik', 'Satvik', 'satwik-kanhere.in'],
  description: BIO.short,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
}

type Crumb = { name: string; path: string }

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

export function webPageSchema({
  path,
  name,
  description,
  type = 'WebPage',
  crumbs,
}: {
  path: string
  name: string
  description: string
  type?: 'WebPage' | 'ProfilePage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'
  crumbs: Crumb[]
}) {
  const url = absoluteUrl(path)
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    ...(type === 'ProfilePage' && {
      mainEntity: { '@id': PERSON_ID },
      dateCreated: isoDateTime(CONTENT_DATES.created),
    }),
    dateModified: isoDateTime(CONTENT_DATES.updated),
    breadcrumb: breadcrumbSchema(crumbs),
  }
}

export const faqSchema = {
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export const publicationSchema = {
  '@type': 'ScholarlyArticle',
  headline: PUBLICATION.title,
  name: PUBLICATION.title,
  author: { '@id': PERSON_ID },
  publisher: { '@type': 'Organization', name: 'Springer Nature', url: 'https://link.springer.com' },
  isPartOf: { '@type': 'Book', name: 'Artificial Intelligence and Sustainable Computing' },
  datePublished: isoDateTime(PUBLICATION.published),
  pagination: PUBLICATION.pages,
  image: { '@type': 'ImageObject', url: absoluteUrl('/opengraph-image'), width: 1200, height: 630 },
  url: PUBLICATION.url,
  sameAs: PUBLICATION.url,
}

export const experienceSchema = EXPERIENCE.map((e) => ({
  '@type': 'OrganizationRole',
  roleName: e.role,
  startDate: e.start,
  ...(e.end && { endDate: e.end }),
  member: { '@id': PERSON_ID },
  memberOf: { '@type': 'Organization', name: e.company, url: e.url },
}))

export function caseStudySchema(w: CaseStudy) {
  const url = absoluteUrl(`/work/${w.slug}`)
  return {
    '@type': 'Article',
    datePublished: isoDateTime(CONTENT_DATES.created),
    dateModified: isoDateTime(CONTENT_DATES.updated),
    '@id': `${url}#article`,
    headline: w.seoTitle,
    description: w.description,
    url,
    mainEntityOfPage: url,
    image: { '@type': 'ImageObject', url: `${url}/opengraph-image`, width: 1200, height: 630 },
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    keywords: [...w.stack, ...w.similarTo.map((x) => `like ${x}`)].join(', '),
    about: w.stack.map((s) => ({ '@type': 'Thing', name: s })),
    inLanguage: 'en',
  }
}

export function blogPostingSchema(p: Post) {
  const url = absoluteUrl(`/writing/${p.slug}`)
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: p.title,
    description: p.description,
    url,
    mainEntityOfPage: url,
    datePublished: isoDateTime(p.published),
    dateModified: isoDateTime(p.updated),
    image: { '@type': 'ImageObject', url: `${url}/opengraph-image`, width: 1200, height: 630 },
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    keywords: p.tags.join(', '),
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
  }
}

/** Wrap one or more schema nodes in a single @graph document. */
export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes })
