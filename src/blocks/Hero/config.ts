import type { Block } from 'payload'

import { headlineLexical, simpleLexical } from '@/fields/defaultLexical'
import { withAnchor } from '../shared'

export const Hero: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Seitenkopf', plural: 'Seitenköpfe' },
  admin: {
    group: 'Einstieg',
  },
  fields: withAnchor([
    {
      name: 'variant',
      type: 'select',
      label: 'Darstellung',
      defaultValue: 'display',
      required: true,
      options: [
        { label: 'Große Überschrift', value: 'display' },
        { label: 'Kompakte Überschrift', value: 'dense' },
        { label: 'Einleitungstext als Überschrift', value: 'excerpt' },
        { label: 'Startseite', value: 'home' },
      ],
    },
    {
      name: 'title',
      type: 'richText',
      label: 'Überschrift',
      editor: headlineLexical,
      required: true,
      admin: {
        description: 'Jeder Absatz wird als eigene Zeile dargestellt. Kursiv ist möglich.',
      },
    },
    {
      name: 'tagline',
      type: 'textarea',
      label: 'Leitsatz',
      admin: {
        condition: (_, siblingData) => siblingData?.variant === 'home',
        description: 'Kursiver Text unten rechts im Seitenkopf der Startseite.',
      },
    },
    {
      name: 'textColumns',
      type: 'array',
      label: 'Textspalten',
      labels: { singular: 'Spalte', plural: 'Spalten' },
      maxRows: 3,
      admin: {
        condition: (_, siblingData) => siblingData?.variant !== 'home',
      },
      fields: [
        {
          name: 'text',
          type: 'textarea',
          label: 'Text',
          required: true,
        },
      ],
    },
    {
      name: 'aside',
      type: 'richText',
      label: 'Seitenspalte',
      editor: simpleLexical,
      admin: {
        condition: (_, siblingData) => siblingData?.variant !== 'home',
        description: 'Z. B. Adresse und Kontaktdaten neben der Überschrift.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'showProjectBadge',
          type: 'checkbox',
          label: 'Runden „Projekt starten“-Button zeigen',
          defaultValue: true,
        },
        {
          name: 'background',
          type: 'select',
          label: 'Hintergrund',
          defaultValue: 'none',
          options: [
            { label: 'Weiß', value: 'none' },
            { label: 'Creme mit Verlauf', value: 'cream' },
            { label: 'Mint mit Struktur', value: 'mint' },
          ],
          admin: {
            condition: (_, siblingData) => siblingData?.variant !== 'home',
          },
        },
      ],
    },
  ]),
}
