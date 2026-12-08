import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Mono, Newsreader, Source_Sans_3 } from 'next/font/google'
import { ContactProvider } from '@/components/journal/contact-panel'
import { PaperSurface } from '@/components/journal/paper-surface'
import { ScrollTrail } from '@/components/journal/scroll-trail'
import { SiteFooter } from '@/components/journal/site-footer'
import { SiteHeader } from '@/components/journal/site-header'
import { site } from '@/data/content'
import './globals.css'

const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-plex-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  generator: 'v0.app',
  openGraph: { title: site.title, description: site.description, type: 'website' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f3f1e8',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const buildYear = new Date().getFullYear()

  return (
    <html lang="en" className={`${newsreader.variable} ${sourceSans.variable} ${plexMono.variable}`}>
      <body className="antialiased">
        <PaperSurface />
        <ContactProvider buildYear={buildYear}>
          <a
            href="#main"
            className="label-mono sr-only z-50 bg-sheet px-3 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Skip to content
          </a>
          <SiteHeader />
          <ScrollTrail />
          <main id="main" className="relative overflow-x-clip">
            {children}
          </main>
          <SiteFooter buildYear={buildYear} />
        </ContactProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
