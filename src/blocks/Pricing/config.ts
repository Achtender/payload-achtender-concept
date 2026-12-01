import type { Block } from 'payload'

import { simpleLexical } from '@/fields/defaultLexical'
import { link } from '@/fields/link'
import { headingField, withAnchor } from '../shared'

const featureList = (name: string, label: string) => ({
  name,
  type: 'array' as const,
  label,
  labels: { singular: 'Punkt', plural: 'Punkte' },
  fields: [
    {
      name: 'text',
      type: 'text' as const,
      label: 'Text',
      required: true,
    },
  ],
})

export const Pricing: Block = {
  slug: 'pricing',
  interfaceName: 'PricingBlock',
  labels: { singular: 'Preistabelle', plural: 'Preistabellen' },
  admin: {
    group: 'Aktion',
  },
  fields: withAnchor([
    headingField(),
    {
      name: 'plans',
      type: 'array',
      label: 'Pakete',
      labels: { singular: 'Paket', plural: 'Pakete' },
      minRows: 1,
      maxRows: 5,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/components/admin/LinkRowLabel#TitleRowLabel',
        },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Name', required: true, admin: { width: '50%' } },
            {
              name: 'label',
              type: 'text',
              label: 'Untertitel',
              admin: { width: '50%', description: 'Z. B. „Sicher und stabil“' },
            },
          ],
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Beschreibung',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'priceMonthly',
              type: 'text',
              label: 'Preis pro Monat',
              admin: { width: '50%', description: 'Z. B. „€ 49“' },
            },
            {
              name: 'priceYearly',
              type: 'text',
              label: 'Preis pro Jahr',
              admin: { width: '50%', description: 'Z. B. „€ 490“' },
            },
          ],
        },
        featureList('included', 'Enthalten'),
        featureList('excluded', 'Nicht enthalten'),
        link({ required: false }),
      ],
    },
    {
      name: 'note',
      type: 'richText',
      label: 'Hinweis unter der Tabelle',
      editor: simpleLexical,
    },
  ]),
}
