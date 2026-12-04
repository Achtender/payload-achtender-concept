import type { Block } from 'payload'

import { defaultLexical } from '@/fields/defaultLexical'
import { link, linkArray } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

type ItemData = { type?: 'text' | 'link' | null }
const isLink = (_: unknown, siblingData: ItemData) => siblingData?.type === 'link'
const isText = (_: unknown, siblingData: ItemData) => siblingData?.type !== 'link'

/**
 * A list of entries: text that opens on click (e.g. FAQ answers) and links to further
 * resources (pages, articles, external URLs, PDFs), mixed in any order.
 */
export const Accordion: Block = {
  slug: 'accordion',
  interfaceName: 'AccordionBlock',
  labels: { singular: 'Aufklappliste', plural: 'Aufklapplisten' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    headingField({
      admin: {
        description: 'Z. B. „Häufige Fragen“, „Weiterlesen“, „Wissen zum Nachlesen“',
      },
    }),
    {
      name: 'intro',
      type: 'textarea',
      label: 'Einleitung',
      admin: { description: 'Optional, steht unter der Überschrift.' },
    },
    {
      name: 'items',
      type: 'array',
      label: 'Einträge',
      labels: { singular: 'Eintrag', plural: 'Einträge' },
      minRows: 1,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/components/admin/LinkRowLabel#TitleRowLabel',
        },
      },
      fields: [
        {
          name: 'type',
          type: 'radio',
          label: 'Art',
          defaultValue: 'text',
          options: [
            { label: 'Aufklappbarer Text', value: 'text' },
            { label: 'Link', value: 'link' },
          ],
          admin: {
            layout: 'horizontal',
            description:
              'Links führen direkt zu einer Seite, einem Beitrag, einer URL oder Datei, z. B. weiterführende Artikel.',
          },
        },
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
              name: 'meta',
              type: 'text',
              label: 'Zusatzinfo',
              admin: {
                width: '30%',
                description:
                  'Optional, z. B. „Blogartikel · SEO“. Bei Dateien leer lassen: Typ und Größe werden ergänzt.',
              },
            },
          ],
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Inhalt',
          editor: defaultLexical,
          admin: { condition: isText },
        },
        linkArray({ maxRows: 3, overrides: { admin: { condition: isText } } }),
        {
          name: 'description',
          type: 'textarea',
          label: 'Beschreibung',
          admin: { condition: isLink, description: 'Optional, ein bis zwei Sätze.' },
        },
        link({
          disableLabel: true,
          label: 'Ziel',
          overrides: {
            admin: {
              condition: isLink,
              description: 'Der Titel ist der Linktext.',
            },
          },
        }),
      ],
    },
    {
      name: 'openFirst',
      type: 'checkbox',
      label: 'Ersten Eintrag geöffnet zeigen',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    {
      name: 'structuredData',
      type: 'checkbox',
      label: 'Als FAQ für Suchmaschinen auszeichnen',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Gibt die Text-Einträge als FAQPage-Daten (schema.org) aus; Links nicht.',
      },
    },
    toneField(['none', 'cream', 'mint']),
  ]),
}
