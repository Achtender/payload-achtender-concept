import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { simpleLexical } from '@/fields/defaultLexical'
import { revalidateGlobal } from '@/hooks/revalidateSite'

/** Company data and defaults that are reused across the site. */
export const Settings: GlobalConfig = {
  slug: 'settings',
  label: 'Unternehmensdaten',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Einstellungen',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Kontakt',
          fields: [
            {
              name: 'companyName',
              type: 'text',
              label: 'Firmenname',
              required: true,
              defaultValue: 'Achtender GmbH',
            },
            {
              type: 'row',
              fields: [
                { name: 'street', type: 'text', label: 'Straße', admin: { width: '50%' } },
                { name: 'postalCode', type: 'text', label: 'PLZ', admin: { width: '20%' } },
                { name: 'city', type: 'text', label: 'Ort', admin: { width: '30%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'phone',
                  type: 'text',
                  label: 'Telefon (Anzeige)',
                  admin: { width: '50%', description: 'Z. B. 07171 876 22 99' },
                },
                {
                  name: 'email',
                  type: 'email',
                  label: 'E-Mail',
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          label: 'Projektanfrage',
          description:
            'Standardinhalte des Abschnitts „Bereit für den nächsten Schritt?“ und des runden „Projekt starten“-Buttons.',
          fields: [
            {
              name: 'projectCta',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'heading',
                  type: 'text',
                  label: 'Überschrift',
                  defaultValue: 'Bereit für den nächsten Schritt?',
                },
                {
                  name: 'text',
                  type: 'richText',
                  label: 'Text',
                  editor: simpleLexical,
                },
                link({ name: 'link', label: 'Link', required: false }),
              ],
            },
            link({
              name: 'projectBadgeLink',
              label: 'Ziel des runden „Projekt starten“-Buttons',
              disableLabel: true,
              required: false,
            }),
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
}
