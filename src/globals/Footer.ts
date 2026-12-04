import type { GlobalConfig } from 'payload'

import { linkArray } from '@/fields/link'
import { revalidateGlobal } from '@/hooks/revalidateSite'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Fußbereich',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Einstellungen',
  },
  fields: [
    linkArray({ name: 'socialLinks', label: 'Social Media', maxRows: 6 }),
    {
      name: 'newsletterForm',
      type: 'relationship',
      label: 'Newsletter-Formular',
      relationTo: 'forms',
      admin: {
        description:
          'Formular für die Newsletteranmeldung: optionaler Text, E-Mail-Feld und optionale Themenauswahl. Der Pfeil zum Absenden steht neben dem E-Mail-Feld.',
      },
    },
    linkArray({ name: 'footerNav', label: 'Navigation', maxRows: 6 }),
    linkArray({ name: 'legalLinks', label: 'Rechtliches', maxRows: 6 }),
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
}
