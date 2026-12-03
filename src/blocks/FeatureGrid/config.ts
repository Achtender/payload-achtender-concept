import type { Block } from 'payload'

import { link } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

export const FeatureGrid: Block = {
  slug: 'featureGrid',
  interfaceName: 'FeatureGridBlock',
  labels: { singular: 'Kachelraster', plural: 'Kachelraster' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    headingField(),
    {
      name: 'intro',
      type: 'textarea',
      label: 'Einleitung',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'style',
          type: 'select',
          label: 'Stil',
          defaultValue: 'plain',
          options: [
            { label: 'Schlicht', value: 'plain' },
            { label: 'Karten mit Linien', value: 'cards' },
            { label: 'Bildkarten', value: 'imageCards' },
          ],
          admin: {
            width: '50%',
            description: 'Bildkarten zeigen das Bild der Kachel; die ganze Karte ist klickbar.',
          },
        },
        {
          name: 'columns',
          type: 'select',
          label: 'Spalten',
          defaultValue: '3',
          options: [
            { label: '2', value: '2' },
            { label: '3', value: '3' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: 'Kacheln',
      labels: { singular: 'Kachel', plural: 'Kacheln' },
      minRows: 1,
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
            {
              name: 'title',
              type: 'text',
              label: 'Titel',
              required: true,
              admin: { width: '70%' },
            },
            {
              name: 'badge',
              type: 'text',
              label: 'Badge',
              admin: { width: '30%', description: 'Z. B. „Auf Anfrage“' },
            },
          ],
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Bild',
          relationTo: 'media',
          admin: {
            condition: (_, __, { blockData }) => blockData?.style === 'imageCards',
            description: 'Format 4:3. Ohne Bild bleibt die Karte textbasiert.',
          },
        },
        {
          name: 'text',
          type: 'textarea',
          label: 'Text',
        },
        {
          name: 'enableLink',
          type: 'checkbox',
          label: 'Mit Link',
        },
        link({
          required: false,
          overrides: {
            admin: {
              condition: (_: unknown, siblingData: { enableLink?: boolean }) =>
                Boolean(siblingData?.enableLink),
            },
          },
        }),
      ],
    },
    toneField(['none', 'cream', 'mint']),
  ]),
}
