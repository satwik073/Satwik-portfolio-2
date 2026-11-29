import { BIO, EDUCATION, EXPERIENCE, LINKS, PROFILE, absoluteUrl } from '@/content/profile'
import { WORK } from '@/content/work'
import { PUBLISHED_POSTS } from '@/content/writing'

export const dynamic = 'force-static'

/**
 * /llms.txt — a plain-text summary for AI assistants (ChatGPT, Claude, Perplexity).
 * Generated from the same content as the pages, so it can never drift out of date.
 */
export function GET() {
  const body = `# ${PROFILE.name}

> ${BIO.short}

${BIO.long.join('\n\n')}

## Facts
- Name: ${PROFILE.name} (also written ${PROFILE.alternateNames[0]})
- Role: ${PROFILE.jobTitle} at ${PROFILE.company.legalName} (${PROFILE.company.name})
- Location: ${PROFILE.location.city} (${PROFILE.location.altCity}), ${PROFILE.location.region}, ${PROFILE.location.country}
- Education: ${EDUCATION.degree}, ${EDUCATION.school} (${EDUCATION.dates}), ${EDUCATION.grade}
- Contact: ${PROFILE.email}

## Pages
- [Home](${absoluteUrl('/')}): Overview, selected work, experience and skills
- [About](${absoluteUrl('/about')}): Biography and career history
- [Résumé](${absoluteUrl('/resume')}): Full résumé in HTML
- [Hire](${absoluteUrl('/hire')}): Roles Satwik is open to, availability and how to hire him
- [Contact](${absoluteUrl('/contact')}): How to reach Satwik

## Experience
${EXPERIENCE.map((e) => `- ${e.role}, ${e.company} (${e.dates}, ${e.location})`).join('\n')}

## Case studies
${WORK.map((w) => `- [${w.title}](${absoluteUrl(`/work/${w.slug}`)}): ${w.description}${w.similarTo.length ? ` Similar in concept to ${w.similarTo.join(', ')}.` : ''}`).join('\n')}
${PUBLISHED_POSTS.length ? `\n## Writing\n${PUBLISHED_POSTS.map((p) => `- [${p.title}](${absoluteUrl(`/writing/${p.slug}`)}): ${p.description}`).join('\n')}\n` : ''}
## Profiles
- [LinkedIn](${LINKS.linkedin})
- [GitHub](${LINKS.github})
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
