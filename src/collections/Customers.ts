import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticated } from '@/access/authenticated'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'

/** Customer logos (formerly the WordPress post type `ae_customer`). They have no own pages. */
export const Customers: CollectionConfig<'customers'> = {
  slug: 'customers',
  labels: {
    singular: 'Kunde',
    plural: 'Kunden',
  },
  orderable: true,
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    group: 'Projekte',
    useAsTitle: 'name',
    defaultColumns: ['name', 'location', 'website'],
    description: 'Die Reihenfolge lässt sich per Drag-and-drop in der Listenansicht ändern.',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      label: 'Name',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'location',
          type: 'text',
          label: 'Ort',
          admin: { width: '50%' },
        },
        {
          name: 'website',
          type: 'text',
          label: 'Website',
          admin: { width: '50%', description: 'Vollständige URL, z. B. https://…' },
        },
      ],
    },
    {
      name: 'logo',
      type: 'upload',
      label: 'Logo',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Logo auf hellem Hintergrund, 16:9.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Auf der Startseite zeigen',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Kundenübersichten können auf diese Auswahl beschränkt werden.',
      },
    },
  ],
  hooks: {
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
}
