import type { Block } from 'payload'

import { defaultLexical } from '@/fields/defaultLexical'
import { headingField, withAnchor } from '../shared'

/** Image next to heading and text, followed by two half-width images (formerly `ae_ref_introduction`). */
export const ProjectIntro: Block = {
  slug: 'projectIntro',
  interfaceName: 'ProjectIntroBlock',
  labels: { singular: 'Projekt: Einführung', plural: 'Projekt: Einführungen' },
  admin: {
    group: 'Projekte',
  },
  fields: withAnchor([
    {
      name: 'label',
      type: 'text',
      label: 'Label',
      admin: { description: 'Kleine Beschriftung links. Standard: „Details“' },
    },
    {
      name: 'imageOne',
      type: 'upload',
      label: 'Bild neben dem Text',
      relationTo: 'media',
    },
    headingField(),
    {
      name: 'content',
      type: 'richText',
      label: 'Text',
      editor: defaultLexical,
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
