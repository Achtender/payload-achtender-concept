import type { Block } from 'payload'

import { link } from '@/fields/link'
import { withAnchor } from '../shared'

export const Statement: Block = {
  slug: 'statement',
  interfaceName: 'StatementBlock',
  labels: { singular: 'Leitgedanke', plural: 'Leitgedanken' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    {
      name: 'text',
      type: 'textarea',
      label: 'Text',
      required: true,
      admin: {
        description: 'Großer, fett gesetzter Text, z. B. die Einleitung auf der Startseite.',
      },
    },
    link({ required: false }),
  ]),
}
