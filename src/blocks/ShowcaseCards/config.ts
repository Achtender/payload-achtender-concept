import type { Block } from 'payload'

import { link } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

/**
 * Heading and intro side by side, then 2–4 cards: a 3:2 visual with the paper grain,
 * title, text and an optional link.
 */
export const ShowcaseCards: Block = {
  slug: 'showcaseCards',
  interfaceName: 'ShowcaseCardsBlock',
  labels: { singular: 'Karten mit Visual', plural: 'Karten mit Visual' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    {
      type: 'row',
      fields: [
        headingField({ admin: { width: '50%' } }),
        {
          name: 'intro',
          type: 'textarea',
          label: 'Einleitung',
          admin: { width: '50%', description: 'Optional, steht rechts neben der Überschrift.' },
        },
      ],
    },
    {
      name: 'items',
      type: 'array',
      label: 'Karten',
      labels: { singular: 'Karte', plural: 'Karten' },
      minRows: 2,
      maxRows: 4,
      admin: {
        initCollapsed: true,
        description: 'Drei Karten stehen nebeneinander, zwei oder vier in zwei Spalten.',
        components: {
          RowLabel: '@/components/admin/LinkRowLabel#TitleRowLabel',
        },
      },
      fields: [
        {
          name: 'visual',
          type: 'upload',
          label: 'Visual',
          relationTo: 'media',
          required: true,
          admin: {
            description: 'Füllt die Fläche im Format 3:2 und wird dafür bei Bedarf beschnitten.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Titel',
          required: true,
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
    {
      name: 'panelTone',
      type: 'select',
      label: 'Farbe der Bildflächen',
      admin: {
        position: 'sidebar',
        description: 'Sichtbar, solange ein Bild lädt, und bei Bildern mit Transparenz.',
      },
      defaultValue: 'muted',
      options: [
        { label: 'Grau', value: 'muted' },
        { label: 'Creme', value: 'cream' },
        { label: 'Mint', value: 'mint' },
      ],
    },
    toneField(['none', 'cream', 'mint']),
  ]),
}
