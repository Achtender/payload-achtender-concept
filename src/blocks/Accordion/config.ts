import type { Block } from 'payload'

import { defaultLexical } from '@/fields/defaultLexical'
import { linkArray } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

export const Accordion: Block = {
  slug: 'accordion',
  interfaceName: 'AccordionBlock',
  labels: { singular: 'Aufklappliste', plural: 'Aufklapplisten' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    headingField({
      admin: { description: 'Z. B. „Unsere Leistungen“, „So arbeiten wir“, „Häufige Fragen“' },
    }),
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
          name: 'title',
          type: 'text',
          label: 'Titel',
          required: true,
        },
        {
          name: 'meta',
          type: 'text',
          label: 'Zusatzinfo',
          admin: { description: 'Optional, z. B. „Vollzeit | Schwäbisch Gmünd“.' },
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Inhalt',
          editor: defaultLexical,
        },
        linkArray({ maxRows: 3 }),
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
        description: 'Gibt die Einträge als FAQPage-Daten (schema.org) aus.',
      },
    },
    toneField(['none', 'cream', 'mint']),
  ]),
}
