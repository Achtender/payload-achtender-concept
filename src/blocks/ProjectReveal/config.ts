import type { Block } from 'payload'

import { defaultLexical } from '@/fields/defaultLexical'
import { link } from '@/fields/link'
import { headingField, withAnchor } from '../shared'

/** Large image, heading, two text columns and two images (formerly `ae_ref_reveal`). */
export const ProjectReveal: Block = {
  slug: 'projectReveal',
  interfaceName: 'ProjectRevealBlock',
  labels: { singular: 'Projekt: Ergebnis', plural: 'Projekt: Ergebnisse' },
  admin: {
    group: 'Projekte',
  },
  fields: withAnchor([
    {
      type: 'row',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          admin: { width: '50%', description: 'Kleine Beschriftung links.' },
        },
        {
          name: 'enableLabelLink',
          type: 'checkbox',
          label: 'Stattdessen einen Link zeigen (z. B. zur Website)',
          admin: { width: '50%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    link({
      name: 'labelLink',
      label: 'Link',
      required: false,
      overrides: {
        admin: {
          condition: (_: unknown, siblingData: { enableLabelLink?: boolean }) =>
            Boolean(siblingData?.enableLabelLink),
        },
      },
    }),
    {
      name: 'imageOne',
      type: 'upload',
      label: 'Großes Bild',
      relationTo: 'media',
    },
    headingField(),
    {
      type: 'row',
      fields: [
        {
          name: 'contentOne',
          type: 'richText',
          label: 'Text links',
          editor: defaultLexical,
          admin: { width: '50%' },
        },
        {
          name: 'contentTwo',
          type: 'richText',
          label: 'Text rechts',
          editor: defaultLexical,
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'imageTwo',
          type: 'upload',
          label: 'Bild unten 1',
          relationTo: 'media',
          admin: { width: '50%' },
        },
        {
          name: 'imageThree',
          type: 'upload',
          label: 'Bild unten 2',
          relationTo: 'media',
          admin: { width: '50%' },
        },
      ],
    },
  ]),
}
