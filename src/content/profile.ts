/**
 * Single source of truth for everything the site says about Satwik.
 * Pages, metadata, JSON-LD, sitemap, llms.txt and humans.txt all read from here,
 * so a change in one place shows up everywhere (and stays consistent for Google).
 *
 * Only put facts here that are true and on the résumé — search engines and
 * recruiters both punish claims that don't match LinkedIn.
 */

import { PUBLISHED_POSTS } from './writing'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://satwik-kanhere.in').replace(/\/$/, '')

/**
 * Real content dates for search engines (sitemap lastmod, schema dates).
 * Bump `updated` whenever you change what the site says.
 */
export const CONTENT_DATES = { created: '2025-01-01', updated: '2026-11-29' } as const

export const absoluteUrl = (path = '/') => (path === '/' ? SITE_URL : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`)

export const PROFILE = {
  name: 'Satwik Kanhere',
  givenName: 'Satwik',
  familyName: 'Kanhere',
  /** Spellings people actually type into Google. */
  /** Spellings and handles people actually search for. */
  alternateNames: ['Satvik Kanhere', 'Satwik', 'Satvik', 'Satwik K', 'Satvik K', 'satwikkanhere', 'satwik073'],
  role: 'Software Engineer',
  jobTitle: 'Software Development Engineer 1',
  headline: 'Next.js · React · TypeScript · FastAPI',
  company: { name: 'WizCommerce', legalName: 'Oritur Technologies', url: 'https://www.wizcommerce.com' },
  location: {
    city: 'Bengaluru',
    altCity: 'Bangalore',
    region: 'Karnataka',
    regionCode: 'IN-KA',
    country: 'India',
    countryCode: 'IN',
    timezone: 'Asia/Kolkata',
    tzLabel: 'IST',
    lat: 12.9716,
    lng: 77.5946,
  },
  email: 'satwikkanhere2003@gmail.com',
  phone: '+91 6284486063',
  phoneHref: 'tel:+916284486063',
  whatsapp: 'https://wa.me/916284486063?text=Hi%20Satwik%2C%20I%20came%20across%20your%20portfolio%20and%20wanted%20to%20connect.',
  photo: '/images/home/satwik.jpg',
  resumePdf: '/satwik-kanhere-resume.pdf',
  status: 'Open to new roles',
  yearsExperience: '2+',
} as const

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/satwikkanhere0730',
  github: 'https://github.com/satwik073',
  x: 'https://x.com/satwikkanhere',
  /** Add your Instagram username here (e.g. 'satwik.dev') — it then appears in the hire bar, footer and Hire page. */
  instagram: '' as string,
  arobix: 'https://assembly-stack.vercel.app',
  flux: 'https://flux-code.vercel.app',
  springer: 'https://link.springer.com/chapter/10.1007/978-981-97-0327-2_37',
} as const

export const INSTAGRAM_URL = LINKS.instagram ? `https://www.instagram.com/${LINKS.instagram}` : ''

export const SOCIALS: { label: string; handle: string; href: string }[] = [
  { label: 'LinkedIn', handle: 'satwikkanhere0730', href: LINKS.linkedin },
  { label: 'GitHub', handle: 'satwik073', href: LINKS.github },
  { label: 'X', handle: '@satwikkanhere', href: LINKS.x },
  { label: 'WhatsApp', handle: PROFILE.phone, href: PROFILE.whatsapp },
  ...(INSTAGRAM_URL ? [{ label: 'Instagram', handle: `@${LINKS.instagram}`, href: INSTAGRAM_URL }] : []),
]

/** Every way to reach Satwik, in priority order — used by the hire bar, footer and Hire page. */
export const CHANNELS: { id: 'whatsapp' | 'mail' | 'phone' | 'linkedin' | 'github' | 'x' | 'instagram'; label: string; href: string }[] = [
  { id: 'whatsapp' as const, label: 'WhatsApp', href: PROFILE.whatsapp },
  { id: 'mail' as const, label: 'Email', href: `mailto:${PROFILE.email}` },
  { id: 'phone' as const, label: 'Call', href: PROFILE.phoneHref },
  { id: 'linkedin' as const, label: 'LinkedIn', href: LINKS.linkedin },
  { id: 'github' as const, label: 'GitHub', href: LINKS.github },
  { id: 'x' as const, label: 'X (Twitter)', href: LINKS.x },
  { id: 'instagram' as const, label: 'Instagram', href: INSTAGRAM_URL },
].filter((c) => c.href)

export const BIO = {
  /** ~155 chars — used as the default meta description. */
  short:
    'Satwik Kanhere (also spelled Satvik) is a Software Engineer in Bengaluru building web apps with Next.js, React, TypeScript and FastAPI at WizCommerce.',
  intro:
    'I’m a software engineer in Bengaluru who builds fast, data-heavy web products. At WizCommerce I ship features across three enterprise products — PIM, CRM and AI Web Studio — with Next.js, React, TypeScript and FastAPI.',
  long: [
    'Satwik Kanhere (also searched as Satvik Kanhere) is a Software Engineer based in Bengaluru, India, with 2+ years of experience building production web applications using Next.js, React.js, TypeScript, JavaScript, FastAPI and REST APIs. He works as Software Development Engineer 1 at Oritur Technologies (WizCommerce).',
    'At WizCommerce he has delivered features across three enterprise products — PIM, CRM and AI Web Studio — including a legacy PHP/WordPress-to-Next.js migration, a PIM admin for catalogs exceeding 100K+ SKUs, a CRM Kanban board built from 0-to-1, Ag-Grid SSRM workflows handling 500K+ records, multi-cart functionality on FastAPI, and a 65% reduction in page-load time across 80+ enterprise clients through CDN caching and asset-delivery optimization on GCP.',
    'Before WizCommerce he was an Application Developer Intern and Scrum Master at Infosys, Mysuru, building Node.js, Express.js, MongoDB and SQL backends and coordinating a 9-member Agile team. He holds a B.Tech in Computer Science and Engineering from Chitkara University Institute of Engineering and Technology (2021–2025) with a CGPA of 9.41, and is a published author with Springer.',
    'Outside work he builds products of his own: Arobix Design Studio, an AI-powered multi-tenant platform for agencies, and Flux, an AI-powered code IDE that runs in the browser.',
  ],
} as const

export const STATS = [
  { value: '2+', label: 'Years shipping to production' },
  { value: '100K+', label: 'SKUs in PIM catalogs' },
  { value: '500K+', label: 'Records in data grids' },
  { value: '65%', label: 'Faster page loads, 80+ clients' },
] as const

export const EXPERIENCE = [
  {
    company: 'WizCommerce',
    legal: 'Oritur Technologies',
    url: 'https://www.wizcommerce.com',
    role: 'Software Development Engineer 1',
    note: 'Joined as Software Engineer Intern, Jul 2024 – Jul 2025',
    start: '2024-07',
    end: null as string | null,
    dates: 'Jul 2024 — Present',
    location: 'Bengaluru, India',
    summary:
      'Feature delivery across three enterprise B2B commerce products — PIM, CRM and AI Web Studio — from legacy migration to data-heavy admin tooling and performance work.',
    points: [
      'Migrated core functionality of a legacy PHP/WordPress platform to Next.js, rebuilding templates and flows as reusable React components.',
      'Built the Product Information Management (PIM) admin from scratch in React for enterprise catalogs exceeding 100K+ SKUs.',
      'Built a CRM Kanban board from 0-to-1 with React, TypeScript and REST APIs — drag-and-drop with real-time updates.',
      'Designed Ag-Grid Server-Side Row Model workflows supporting 500K+ records across 3 enterprise products.',
      'Built multi-cart on Next.js + FastAPI: multiple carts of 1,000+ products each, with optimistic updates.',
      'Cut page-load time by 65% across 80+ enterprise clients with CDN caching, content hashing and cache-busting on GCP.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Ag-Grid', 'GCP'],
  },
  {
    company: 'Infosys',
    legal: 'Infosys',
    url: 'https://www.infosys.com',
    role: 'Application Developer Intern & Scrum Master',
    note: '',
    start: '2024-05',
    end: '2024-06',
    dates: 'May 2024 — Jun 2024',
    location: 'Mysuru, India',
    summary: 'Backend development and Agile delivery for a 9-member team.',
    points: [
      'Developed backend functionality with Node.js, Express.js, MongoDB, SQL and REST APIs.',
      'Coordinated a 9-member Agile team across 4 sprint milestones — standups, code reviews and delivery tracking.',
    ],
    stack: ['Node.js', 'Express.js', 'MongoDB', 'SQL'],
  },
] as const

export const SKILLS = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript (ES6+)', 'Java', 'SQL'] },
  { group: 'Frontend', items: ['Next.js', 'React', 'Tailwind CSS', 'Ag-Grid', 'HTML5', 'CSS3'] },
  { group: 'Backend & APIs', items: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma'] },
  { group: 'Cloud & Performance', items: ['GCP', 'Docker', 'CDN caching', 'Content hashing', 'Cloudflare', 'Sentry'] },
  { group: 'Ways of working', items: ['Component architecture', 'Performance optimization', 'Code reviews', 'Agile', 'Jira', 'Cursor', 'Claude'] },
] as const

export const EDUCATION = {
  school: 'Chitkara University Institute of Engineering and Technology',
  short: 'Chitkara University',
  url: 'https://www.chitkara.edu.in',
  degree: 'B.Tech. in Computer Science and Engineering',
  grade: 'CGPA 9.41',
  dates: '2021 — 2025',
  location: 'Chandigarh, India',
} as const

export const PUBLICATION = {
  title: 'A Systematic Analysis Based on Blockchain and IoT Are Leading the Way for Effective Data Management',
  venue: 'Springer — Artificial Intelligence and Sustainable Computing',
  year: '2024',
  /** "First Online" date on Springer Nature Link */
  published: '2024-04-24',
  pages: '503–517',
  url: LINKS.springer,
} as const

export const FAQ = [
  {
    q: 'Who is Satwik Kanhere?',
    a: 'Satwik Kanhere (also spelled Satvik Kanhere) is a Software Engineer based in Bengaluru, India. He is a Software Development Engineer 1 at Oritur Technologies (WizCommerce) with 2+ years of experience building production web applications in Next.js, React, TypeScript and FastAPI.',
  },
  {
    q: 'Is it Satwik Kanhere or Satvik Kanhere?',
    a: 'Both spellings refer to the same person. His name is written Satwik Kanhere, and it is often searched as Satvik Kanhere, or simply Satwik or Satvik. This site — satwik-kanhere.in — is his official portfolio, with links to his LinkedIn (satwikkanhere0730) and GitHub (satwik073).',
  },
  {
    q: 'Where is Satwik Kanhere based?',
    a: 'Bengaluru (Bangalore), Karnataka, India — working in IST and open to on-site, hybrid and remote roles.',
  },
  {
    q: 'What does Satwik Kanhere work on?',
    a: 'Enterprise B2B commerce software at WizCommerce: a PHP/WordPress-to-Next.js migration, a PIM admin for 100K+ SKU catalogs, a CRM Kanban board, Ag-Grid SSRM grids for 500K+ records, multi-cart on FastAPI, and a 65% page-load reduction across 80+ clients.',
  },
  {
    q: 'What is Satwik Kanhere’s tech stack?',
    a: 'TypeScript, JavaScript, Java and SQL; Next.js, React, Tailwind CSS and Ag-Grid on the frontend; FastAPI, Node.js and Express behind it; PostgreSQL, MongoDB and MySQL for data; GCP, Docker, Cloudflare and Sentry in production.',
  },
  {
    q: 'What is Satwik Kanhere’s experience with Next.js and React?',
    a: 'Satwik Kanhere has 2+ years of production experience with Next.js, React and TypeScript at WizCommerce: he migrated a legacy PHP/WordPress platform to Next.js, built the PIM admin for 100K+ SKU catalogs and a CRM Kanban board in React, and designed Ag-Grid Server-Side Row Model grids for 500K+ records.',
  },
  {
    q: 'What has Satwik Kanhere built outside work?',
    a: 'Arobix Design Studio, an AI-powered multi-tenant platform for agencies built with Next.js, Prisma, MySQL, Cloudflare and Sentry; and Flux, an AI-powered code IDE that runs in the browser using Next.js and WebContainers.',
  },
  {
    q: 'What is Satwik Kanhere’s education?',
    a: 'B.Tech in Computer Science and Engineering from Chitkara University Institute of Engineering and Technology (2021–2025), CGPA 9.41. He is also a published author with Springer.',
  },
  {
    q: 'How do I hire or contact Satwik Kanhere?',
    a: 'Email satwikkanhere2003@gmail.com, message on LinkedIn (satwikkanhere0730) or WhatsApp +91 6284486063. He is open to Software Engineer, frontend and full-stack roles — see satwik-kanhere.in/hire for availability and ways to reach him.',
  },
] as const

/** "Writing" appears in navigation only once at least one article is published. */
export const NAV: { label: string; href: string }[] = [
  { label: 'Work', href: '/work' },
  ...(PUBLISHED_POSTS.length ? [{ label: 'Writing', href: '/writing' }] : []),
  { label: 'About', href: '/about' },
  { label: 'Résumé', href: '/resume' },
  { label: 'Contact', href: '/contact' },
]
