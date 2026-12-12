/**
 * Role pages at /hire/[slug] — one per job title recruiters search for
 * ("full-stack developer bengaluru", "react frontend developer portfolio").
 *
 * Each page has its own pitch, skills, case studies and articles, so none is
 * a thin copy of another. Facts come from the résumé only.
 */
export type Role = {
  slug: string
  /** Job title as recruiters write it */
  title: string
  /** Other titles for the same job, used in copy and schema */
  aliases: string[]
  /** <title>, ≤60 chars */
  seoTitle: string
  /** meta description, ≤155 chars */
  description: string
  pitch: string[]
  skills: string[]
  /** Case study slugs, most relevant first */
  cases: string[]
  /** Article tags to pull relevant writing from */
  tags: string[]
}

export const ROLES: Role[] = [
  {
    slug: 'software-engineer',
    title: 'Software Engineer',
    aliases: ['Software Developer', 'SDE', 'Software Development Engineer', 'Web Developer'],
    seoTitle: 'Hire a Software Engineer in Bengaluru — Satwik Kanhere',
    description:
      'Satwik Kanhere: Software Engineer (SDE) in Bengaluru, 2+ years shipping enterprise web products in Next.js, React, TypeScript and FastAPI. Open to roles.',
    pitch: [
      'I’m a Software Development Engineer at WizCommerce in Bengaluru, shipping features across three enterprise B2B products — PIM, CRM and AI Web Studio — used by 80+ enterprise clients.',
      'My work spans the whole delivery: data-heavy admin tools, legacy migration, performance and the APIs behind them. I’m comfortable owning a feature from the first ticket to production and the bug reports after.',
    ],
    skills: ['TypeScript', 'JavaScript', 'Next.js', 'React', 'FastAPI', 'Node.js', 'SQL', 'REST APIs', 'GCP', 'Git', 'Agile'],
    cases: ['ag-grid-ssrm-500k-records', 'pim-admin-100k-skus', 'page-load-65-percent-faster', 'php-wordpress-to-nextjs-migration'],
    tags: ['Performance', 'TypeScript'],
  },
  {
    slug: 'full-stack-developer',
    title: 'Full-Stack Developer',
    aliases: ['Full-Stack Engineer', 'Fullstack Developer', 'MERN / Next.js Developer'],
    seoTitle: 'Full-Stack Developer in Bengaluru (Next.js, FastAPI)',
    description:
      'Hire Satwik Kanhere, a full-stack developer in Bengaluru: Next.js and React front ends on FastAPI and Node.js back ends, with SQL, Prisma and MongoDB.',
    pitch: [
      'I build both halves of a feature: a Next.js and React interface, and the FastAPI or Node.js endpoints, data model and queries behind it.',
      'At WizCommerce I built multi-cart on Next.js + FastAPI — multiple carts of 1,000+ products each with optimistic updates. On my own I built Arobix, a multi-tenant SaaS on Next.js, Prisma and MySQL, and Flux, a browser-based AI code IDE.',
    ],
    skills: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Python', 'Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'MongoDB', 'Prisma', 'Docker'],
    cases: ['multi-cart-nextjs-fastapi', 'arobix-design-studio', 'flux-ai-code-ide', 'ai-web-studio'],
    tags: ['FastAPI', 'Next.js'],
  },
  {
    slug: 'frontend-developer',
    title: 'Frontend Developer',
    aliases: ['Frontend Engineer', 'React Developer', 'UI Engineer', 'React.js Developer'],
    seoTitle: 'Frontend Developer in Bengaluru (React, Next.js)',
    description:
      'Hire Satwik Kanhere, a React and Next.js frontend developer in Bengaluru who builds fast, data-heavy interfaces: data grids, Kanban boards and admin tools.',
    pitch: [
      'I specialise in interfaces that have to stay fast with a lot of data: Ag-Grid server-side workflows over 500K+ records, a PIM admin for 100K+ SKU catalogs and a real-time drag-and-drop CRM Kanban board.',
      'I care about the parts users feel — load time, responsiveness and accessibility. I cut page-load time by 65% across 80+ enterprise clients, and this site scores 100 on PageSpeed.',
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Ag-Grid', 'HTML5', 'CSS3', 'Accessibility', 'Core Web Vitals'],
    cases: ['ag-grid-ssrm-500k-records', 'crm-kanban-board', 'pim-admin-100k-skus', 'page-load-65-percent-faster'],
    tags: ['React', 'AG Grid'],
  },
  {
    slug: 'backend-developer',
    title: 'Backend Developer',
    aliases: ['Backend Engineer', 'Python Developer', 'FastAPI Developer', 'Node.js Developer'],
    seoTitle: 'Backend Developer in Bengaluru (FastAPI, Node.js)',
    description:
      'Hire Satwik Kanhere, a backend developer in Bengaluru building APIs with FastAPI and Node.js: pagination, server-side grids, SQL, MongoDB and caching.',
    pitch: [
      'I design APIs that front ends enjoy using: FastAPI endpoints for server-side sorting, filtering and grouping over 500K+ records, and cart APIs that support optimistic updates.',
      'At Infosys I built Node.js, Express.js, MongoDB and SQL backends as an Application Developer Intern. I also handle the delivery side — CDN caching and content hashing on GCP cut page loads by 65%.',
    ],
    skills: ['FastAPI', 'Python', 'Node.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'Prisma', 'GCP', 'Docker'],
    cases: ['multi-cart-nextjs-fastapi', 'ag-grid-ssrm-500k-records', 'page-load-65-percent-faster', 'arobix-design-studio'],
    tags: ['FastAPI', 'SQL', 'Python'],
  },
  {
    slug: 'nextjs-developer',
    title: 'Next.js Developer',
    aliases: ['Next.js Engineer', 'React / Next.js Developer'],
    seoTitle: 'Next.js Developer in Bengaluru — Satwik Kanhere',
    description:
      'Hire Satwik Kanhere, a Next.js developer in Bengaluru: App Router, legacy WordPress/PHP migrations, SEO, caching and 100/100 PageSpeed scores.',
    pitch: [
      'Next.js is my main tool. I migrated core flows of a legacy PHP/WordPress platform to Next.js one flow at a time, and built multi-cart and multi-tenant SaaS products on it.',
      'I know the parts that decide whether a Next.js app succeeds: App Router data fetching, caching and revalidation, metadata and structured data for SEO, and Core Web Vitals. This site is built on Next.js 16 and scores 100 across PageSpeed.',
    ],
    skills: ['Next.js', 'React', 'TypeScript', 'App Router', 'Server Components', 'SEO', 'Vercel', 'Prisma', 'Tailwind CSS'],
    cases: ['php-wordpress-to-nextjs-migration', 'multi-cart-nextjs-fastapi', 'page-load-65-percent-faster', 'arobix-design-studio'],
    tags: ['Next.js', 'SEO'],
  },
]

export const getRole = (slug: string) => ROLES.find((r) => r.slug === slug)
