import type { Block } from 'payload'

import { link } from '@/fields/link'
import { headingField, withAnchor } from '../shared'

/** The "Nächstes Linsenessen" card with dates, free seats and a registration link. */
export const EventCard: Block = {
  slug: 'eventCard',
  interfaceName: 'EventCardBlock',
  labels: { singular: 'Veranstaltung', plural: 'Veranstaltungen' },
  admin: {
    group: 'Aktion',
  },
  fields: withAnchor([
    headingField({ required: true }),
    {
      name: 'dates',
      type: 'textarea',
      label: 'Termine',
      admin: { description: 'Ein Termin pro Zeile, z. B. „Mittwoch, 02. Dezember 2026“.' },
    },
    {
      name: 'text',
      type: 'textarea',
      label: 'Text',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'highlight',
          type: 'text',
          label: 'Große Zahl',
          admin: { width: '30%', description: 'Z. B. „15“' },
        },
        {
          name: 'highlightText',
          type: 'textarea',
          label: 'Text zur Zahl',
          admin: { width: '70%' },
        },
      ],
    },
    link({ required: false }),
    {
      name: 'image',
      type: 'upload',
      label: 'Illustration',
      relationTo: 'media',
    },
  ]),
}
