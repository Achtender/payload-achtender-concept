import type { Block } from 'payload'

import { defaultLexical } from '@/fields/defaultLexical'
import { linkArray } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

export const MediaText: Block = {
  slug: 'mediaText',
  interfaceName: 'MediaTextBlock',
  labels: { singular: 'Text mit Bild', plural: 'Texte mit Bild' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    headingField(),
    {
      name: 'content',
      type: 'richText',
      label: 'Text',
      editor: defaultLexical,
    },
    linkArray({ maxRows: 4 }),
    {
      name: 'image',
      type: 'upload',
      label: 'Bild',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'imagePosition',
      type: 'select',
      label: 'Bildposition',
      defaultValue: 'end',
      options: [
        { label: 'Rechts', value: 'end' },
        { label: 'Links', value: 'start' },
      ],
      admin: { position: 'sidebar' },
    },
    toneField(),
  ]),
}
