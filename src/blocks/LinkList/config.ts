import type { Block } from 'payload'

import { linkArray } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

export const LinkList: Block = {
  slug: 'linkList',
  interfaceName: 'LinkListBlock',
  labels: { singular: 'Linkliste', plural: 'Linklisten' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    {
      name: 'layout',
      type: 'select',
      label: 'Darstellung',
      defaultValue: 'grid',
      options: [
        { label: 'Raster mit Überschrift', value: 'grid' },
        { label: 'Kleines Label links, Links rechts', value: 'sideLabel' },
      ],
    },
    headingField({
      admin: {
        description: 'Bei „Kleines Label links“ wird die Überschrift als Label gezeigt.',
      },
    }),
    {
      name: 'intro',
      type: 'textarea',
      label: 'Einleitung',
      admin: {
        condition: (_, siblingData) => siblingData?.layout !== 'sideLabel',
      },
    },
    linkArray({ overrides: { minRows: 1 } }),
    toneField(['none', 'cream', 'mint']),
  ]),
}
