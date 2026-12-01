import type { Block } from 'payload'

import { link } from '@/fields/link'
import { withAnchor } from '../shared'

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: { singular: 'Bilder', plural: 'Bilder' },
  admin: {
    group: 'Medien',
  },
  fields: withAnchor([
    {
      name: 'layout',
      type: 'select',
      label: 'Anordnung',
      defaultValue: 'pairs',
      required: true,
      options: [
        { label: 'Versetzte Paare', value: 'pairs' },
        { label: 'Ein großes Bild', value: 'single' },
        { label: 'Drei nebeneinander', value: 'row' },
        { label: 'Scrollbare Leiste (z. B. Website-Screenshots)', value: 'strip' },
      ],
    },
    {
      name: 'label',
      type: 'text',
      label: 'Label',
      admin: {
        description: 'Optional. Kleine Beschriftung links neben den Bildern, z. B. „Räume mieten“.',
      },
    },
    link({
      name: 'labelLink',
      label: 'Link unter dem Label',
      required: false,
      overrides: {
        admin: {
          condition: (_: unknown, siblingData: { label?: string }) => Boolean(siblingData?.label),
        },
      },
    }),
    {
      name: 'images',
      type: 'array',
      label: 'Bilder',
      labels: { singular: 'Bild', plural: 'Bilder' },
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          label: 'Bild',
          relationTo: 'media',
          required: true,
        },
      ],
    },
  ]),
}
