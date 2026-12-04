import type { Block } from 'payload'

import { defaultLexical } from '@/fields/defaultLexical'
import { linkArray } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

export const Text: Block = {
  slug: 'text',
  interfaceName: 'TextBlock',
  labels: { singular: 'Text', plural: 'Texte' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    {
      name: 'layout',
      type: 'select',
      label: 'Aufteilung',
      defaultValue: 'sideHeading',
      required: true,
      options: [
        { label: 'Überschrift links, Text rechts', value: 'sideHeading' },
        { label: 'Kleines Label links, Überschrift und Text rechts', value: 'sideLabel' },
        { label: 'Überschrift links (ein Drittel), Spalten rechts', value: 'split' },
        { label: 'Überschrift über dem Text', value: 'stacked' },
      ],
    },
    {
      name: 'label',
      type: 'text',
      label: 'Label',
      admin: {
        condition: (_, siblingData) => siblingData?.layout === 'sideLabel',
        description: 'Kleine Großbuchstaben-Beschriftung links, z. B. „Unser Team“.',
      },
    },
    {
      type: 'row',
      fields: [
        headingField({ admin: { width: '70%' } }),
        {
          name: 'badge',
          type: 'text',
          label: 'Hinweis-Badge',
          admin: { width: '30%', description: 'Z. B. „Ausbau geplant“' },
        },
      ],
    },
    {
      name: 'columns',
      type: 'array',
      label: 'Textspalten',
      labels: { singular: 'Spalte', plural: 'Spalten' },
      minRows: 1,
      maxRows: 3,
      fields: [
        {
          name: 'content',
          type: 'richText',
          label: 'Text',
          editor: defaultLexical,
        },
        linkArray({ maxRows: 4 }),
      ],
    },
    linkArray({
      maxRows: 6,
      overrides: { admin: { description: 'Links unterhalb aller Spalten.' } },
    }),
    {
      name: 'images',
      type: 'upload',
      label: 'Bilder',
      relationTo: 'media',
      hasMany: true,
      admin: {
        description:
          'Optional: eine Zeile mit Bildern unter dem Text, bündig mit der Textspalte. Ein Bild füllt die Breite, zwei stehen nebeneinander, ab drei in einem Raster. Die Reihenfolge lässt sich per Ziehen ändern.',
      },
    },
    toneField(),
  ]),
}
