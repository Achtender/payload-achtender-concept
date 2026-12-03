import type { Block } from 'payload'

import { link } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

/**
 * Further resources such as guides, articles, checklists or PDFs. Every row is a link with
 * a short description; an image is optional, so resources can be visual or text-only.
 */
export const ResourceList: Block = {
  slug: 'resourceList',
  interfaceName: 'ResourceListBlock',
  labels: { singular: 'Ressourcenliste', plural: 'Ressourcenlisten' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    headingField({
      admin: { description: 'Z. B. „Ressourcen“, „Wissen zum Nachlesen“, „Downloads“' },
    }),
    {
      name: 'intro',
      type: 'textarea',
      label: 'Einleitung',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Ressourcen',
      labels: { singular: 'Ressource', plural: 'Ressourcen' },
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
              name: 'meta',
              type: 'text',
              label: 'Zusatzinfo',
              admin: {
                width: '30%',
                description:
                  'Z. B. „Leitfaden · 4 Min.“. Bei Dateien leer lassen: Typ und Größe werden automatisch ergänzt.',
              },
            },
          ],
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Beschreibung',
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Bild',
          relationTo: 'media',
          admin: { description: 'Optional. Wird als kleines Vorschaubild gezeigt.' },
        },
        link({
          disableLabel: true,
          label: 'Ziel',
          overrides: {
            admin: {
              description:
                'Seite, Beitrag, eigene URL oder Datei (z. B. PDF). Der Titel ist der Linktext.',
            },
          },
        }),
      ],
    },
    toneField(['none', 'cream', 'mint']),
  ]),
}
