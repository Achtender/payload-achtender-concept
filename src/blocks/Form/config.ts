import type { Block } from 'payload'

import { simpleLexical } from '@/fields/defaultLexical'
import { headingField, withAnchor } from '../shared'

export const FormBlock: Block = {
  slug: 'formBlock',
  interfaceName: 'FormBlock',
  labels: { singular: 'Formular', plural: 'Formulare' },
  admin: {
    group: 'Aktion',
  },
  fields: withAnchor([
    {
      name: 'form',
      type: 'relationship',
      label: 'Formular',
      relationTo: 'forms',
      required: true,
    },
    headingField(),
    {
      name: 'intro',
      type: 'richText',
      label: 'Einleitung',
      editor: simpleLexical,
    },
    {
      name: 'appearance',
      type: 'select',
      label: 'Darstellung',
      defaultValue: 'plain',
      options: [
        { label: 'Schlicht', value: 'plain' },
        { label: 'Karte (Mint)', value: 'card' },
      ],
    },
  ]),
}
