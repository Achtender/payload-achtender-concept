import type { Block } from 'payload'

import { headingField, withAnchor } from '../shared'

export const ContactPerson: Block = {
  slug: 'contactPerson',
  interfaceName: 'ContactPersonBlock',
  labels: { singular: 'Ansprechpartner', plural: 'Ansprechpartner' },
  admin: {
    group: 'Aktion',
  },
  fields: withAnchor([
    headingField({ defaultValue: 'Ansprechpartner' }),
    {
      name: 'people',
      type: 'array',
      label: 'Personen',
      labels: { singular: 'Person', plural: 'Personen' },
      minRows: 1,
      maxRows: 4,
      admin: {
        components: {
          RowLabel: '@/components/admin/LinkRowLabel#TitleRowLabel',
        },
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', type: 'text', label: 'Name', required: true, admin: { width: '50%' } },
            { name: 'role', type: 'text', label: 'Funktion', admin: { width: '50%' } },
          ],
        },
        {
          name: 'image',
          type: 'upload',
          label: 'Foto',
          relationTo: 'media',
        },
        {
          type: 'row',
          fields: [
            { name: 'phone', type: 'text', label: 'Telefon', admin: { width: '50%' } },
            { name: 'email', type: 'email', label: 'E-Mail', admin: { width: '50%' } },
          ],
        },
      ],
    },
  ]),
}
