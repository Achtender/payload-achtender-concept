import type { Metadata, Viewport } from 'next'
import { Lexend } from 'next/font/google'
import localFont from 'next/font/local'
import { draftMode } from 'next/headers'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { getServerSideURL } from '@/utilities/getURL'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'

import './globals.css'

const satoshi = localFont({
  src: [
    { path: './fonts/Satoshi-Variable.woff2', weight: '300 900', style: 'normal' },
    { path: './fonts/Satoshi-VariableItalic.woff2', weight: '300 900', style: 'italic' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
})

/* Text font. Downloaded at build time and served from this site, so the
   browser never contacts Google. Lexend has no italic cut. */
const lexend = Lexend({
  subsets: ['latin'],
  variable: '--font-lexend',
  display: 'swap',
})

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html lang="de" className={`${satoshi.variable} ${lexend.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-base focus:font-strong focus:shadow-lg focus:outline-2 focus:outline-black"
        >
          Zum Inhalt springen
        </a>
        <SiteHeader />
        <main id="main" className="wp-main">
          {children}
        </main>
        <SiteFooter />
        {/* <AdminBar preview={isEnabled} /> */}
      </body>
    </html>
  )
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    default: 'Achtender – Werbeagentur in Schwäbisch Gmünd',
    template: '%s – Achtender',
  },
  description:
    'Wir entwickeln strategische Kommunikationslösungen, ganzheitliche Markensysteme und sorgen mit kanalübergreifenden Werbekampagnen für Aufmerksamkeit',
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/icon-192x192.png', type: 'image/png' }],
  },
  openGraph: mergeOpenGraph(),
}
