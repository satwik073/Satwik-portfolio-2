import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import HirePopup from '@/components/HirePopup'
import ClickNotify from '@/components/ClickNotify'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import SmoothScroll from '@/components/SmoothScroll'
import { DEFAULT_THEME, THEME_BOOT_SCRIPT, isDarkTheme } from '@/content/themes'
import { A11Y_BOOT_SCRIPT } from '@/content/a11y'
import CommandPaletteLoader from '@/components/CommandPaletteLoader'
import { BIO, LINKS, PROFILE, SITE_URL } from '@/content/profile'
import { GOOGLE_SITE_VERIFICATION, graph, personSchema, websiteSchema } from '@/lib/seo'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
// Only used in the ⌘K palette — don't preload it on every page.
// Labels and indexes use the mono face; it is small, so swap in when ready.
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', weight: '400', preload: false })
// Editorial accent: italic serif for a few highlighted words in headings.
const instrument = Instrument_Serif({ subsets: ['latin'], variable: '--font-instrument', display: 'swap', weight: '400', style: 'italic' })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#ffffff' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — Software Engineer in Bengaluru`,
    template: `%s · ${PROFILE.name}`,
  },
  description: BIO.short,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  alternates: { canonical: SITE_URL, languages: { en: SITE_URL, 'x-default': SITE_URL } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: { siteName: PROFILE.name, locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', creator: '@satwikkanhere' },
  verification: { google: GOOGLE_SITE_VERIFICATION },
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: '/favicon.ico?v=3', sizes: 'any' }, { url: '/icon-192.png?v=3', type: 'image/png', sizes: '192x192' }],
    apple: '/apple-touch-icon.png?v=3',
  },
}


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      data-theme={DEFAULT_THEME}
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable}${isDarkTheme(DEFAULT_THEME) ? ' dark' : ''}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT + A11Y_BOOT_SCRIPT }} />
        <link rel='alternate' type='text/plain' href='/llms.txt' title='llms.txt' />
        <link rel='alternate' type='application/rss+xml' href='/feed.xml' title='Satwik Kanhere — Engineering notes' />
        {/* Identity: ties this site to the same person's profiles */}
        <link rel='me' href={LINKS.linkedin} />
        <link rel='me' href={LINKS.github} />
        <link rel='me' href={LINKS.x} />
      </head>
      <body>
        <JsonLd data={graph(personSchema, websiteSchema)} />
        <a
          href='#main'
          className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper'>
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <ClickNotify />
        <HirePopup photo={PROFILE.photo} status={PROFILE.status} resume={PROFILE.resumePdf} email={PROFILE.email} />
        <CommandPaletteLoader />
        <SmoothScroll />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
