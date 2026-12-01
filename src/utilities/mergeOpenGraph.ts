import type { Metadata } from 'next'

const defaultOpenGraph: Metadata['openGraph'] = {
  type: 'website',
  locale: 'de_DE',
  siteName: 'Achtender',
  title: 'Achtender – Werbeagentur in Schwäbisch Gmünd',
  description:
    'Wir entwickeln strategische Kommunikationslösungen, ganzheitliche Markensysteme und sorgen mit kanalübergreifenden Werbekampagnen für Aufmerksamkeit',
}

export const mergeOpenGraph = (og?: Metadata['openGraph']): Metadata['openGraph'] => ({
  ...defaultOpenGraph,
  ...og,
})
