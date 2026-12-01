import type { Block } from 'payload'

import { simpleLexical } from '@/fields/defaultLexical'
import { linkArray } from '@/fields/link'
import { withAnchor } from '../shared'

export const CallToAction: Block = {
  slug: 'callToAction',
  interfaceName: 'CallToActionBlock',
  labels: { singular: 'Projektanfrage', plural: 'Projektanfragen' },
  admin: {
    group: 'Aktion',
  },
  fields: withAnchor([
    {
      name: 'tone',
      type: 'select',
      label: 'Darstellung',
      defaultValue: 'dark',
      options: [
        { label: 'Schwarz', value: 'dark' },
        { label: 'Hell mit Verlauf', value: 'light' },
      ],
    },
    {
      name: 'useDefaults',
      type: 'checkbox',
      label: 'Standardtexte aus den Unternehmensdaten verwenden',
      defaultValue: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Überschrift',
      admin: {
        condition: (_, siblingData) => !siblingData?.useDefaults,
      },
    },
    {
      name: 'text',
      type: 'richText',
      label: 'Text',
      editor: simpleLexical,
      admin: {
        condition: (_, siblingData) => !siblingData?.useDefaults,
      },
    },
    linkArray({
      maxRows: 3,
      overrides: {
        admin: {
          condition: (_: unknown, siblingData: { useDefaults?: boolean }) =>
            !siblingData?.useDefaults,
        },
      },
    }),
    {
      name: 'showContact',
      type: 'checkbox',
      label: 'Telefon und E-Mail anzeigen',
      defaultValue: true,
    },
  ]),
}
