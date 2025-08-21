import './globals.css'
import type { ReactNode } from 'react'
import { Inter } from 'next/font/google'
import { SITE } from '@/site.config'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/react'
import Link from 'next/link'
import { CommandPalette } from '@/components/command-palette'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: SITE.title,
    template: '%s — Anurag Moyde',
  },
  description: SITE.description,
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    images: [{ url: SITE.ogImage, width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE.title,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  alternates: {
    canonical: '/',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} min-h-screen bg-background text-foreground`}
        suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="container-gutter py-8 md:py-12">{children}</main>
          <Footer />
          <Analytics />
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container-gutter flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          {SITE.name}
        </Link>
        <nav className="hidden gap-6 md:flex">
          {[
            ['Home', '/'],
            ['Experience', '/experience'],
            ['Projects', '/projects'],
            ['Leadership', '/leadership'],
            ['Awards', '/awards'],
            ['About', '/about'],
            ['Contact', '/contact'],
            ['Resume', '/resume'],
          ].map(([label, href]) => (
            <Link key={href} href={href as string} className="text-sm text-muted-foreground hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href={{ pathname: '/resume' }} className="inline-flex items-center rounded-2xl bg-primary px-4 py-2 text-primary-foreground shadow-sm hover:opacity-90">
            View Resume
          </Link>
          <Link href={{ pathname: '/contact' }} className="hidden rounded-2xl border px-4 py-2 md:inline-flex">
            Contact
          </Link>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="border-t py-8 text-sm text-muted-foreground">
      <div className="container-gutter grid gap-6 md:grid-cols-3">
        <div>
          <div className="font-medium text-foreground">{SITE.name}</div>
          <div className="mt-1">{SITE.location} • Age 21</div>
          <div className="mt-2">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</div>
        </div>
        <div className="space-y-2">
          <div className="font-medium text-foreground">Quick Links</div>
          <div className="flex flex-wrap gap-3">
            {[
              ['Experience', '/experience'],
              ['Projects', '/projects'],
              ['Leadership', '/leadership'],
              ['Awards', '/awards'],
              ['About', '/about'],
              ['Contact', '/contact'],
              ['Resume', '/resume'],
            ].map(([label, href]) => (
              <Link key={href} href={href as string} className="hover:text-foreground">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="space-y-2">
          <div className="font-medium text-foreground">Contact</div>
          <div>
            <a className="hover:text-foreground" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </div>
          <div>
            <a className="hover:text-foreground" href={`tel:${SITE.phone}`}>{SITE.phone}</a>
          </div>
        </div>
      </div>
      <div className="container-gutter mt-6 text-xs">Last updated: {new Date().toISOString().slice(0,10)}</div>
    </footer>
  )
} 