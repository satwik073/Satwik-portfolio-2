import { LINKS, PROFILE, SITE_URL, absoluteUrl } from '@/content/profile'

export const dynamic = 'force-static'

/** "Save contact" card: recruiters can add Satwik to their phone or address book in one tap. */
export function GET() {
  const tel = PROFILE.phone.replace(/\s/g, '')
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${PROFILE.familyName};${PROFILE.givenName};;;`,
    `FN:${PROFILE.name}`,
    `NICKNAME:Satvik Kanhere`,
    `TITLE:${PROFILE.jobTitle}`,
    `ORG:${PROFILE.company.legalName} (${PROFILE.company.name})`,
    `TEL;TYPE=CELL:${tel}`,
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `URL:${SITE_URL}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${LINKS.linkedin}`,
    `X-SOCIALPROFILE;TYPE=github:${LINKS.github}`,
    `ADR;TYPE=WORK:;;;${PROFILE.location.city};${PROFILE.location.region};;${PROFILE.location.country}`,
    `PHOTO;VALUE=URI:${absoluteUrl(PROFILE.photo)}`,
    `NOTE:${PROFILE.role} · ${PROFILE.headline} · ${PROFILE.status}`,
    'END:VCARD',
  ].join('\r\n')

  return new Response(vcard + '\r\n', {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="satwik-kanhere.vcf"',
    },
  })
}
