import type { GlobalConfig } from 'payload'

import { link, linkArray } from '@/fields/link'
import { revalidateGlobal } from '@/hooks/revalidateSite'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Kopfbereich',
  access: {
    read: () => true,
  },
  admin: {
    group: 'Einstellungen',
  },
  fields: [
    linkArray({
      name: 'mainNav',
      label: 'Hauptnavigation',
      maxRows: 5,
      overrides: {
        admin: {
          description: 'Wird auf großen Bildschirmen direkt im Kopfbereich angezeigt.',
        },
      },
    }),
    linkArray({
      name: 'menuNav',
      label: 'Menü',
      maxRows: 12,
      overrides: {
        admin: {
          description: 'Weitere Links im aufklappbaren Menü.',
        },
      },
    }),
    link({
      name: 'cta',
      label: 'Aktion im Menü',
      required: false,
      overrides: {
        admin: {
          description: 'Z. B. „Projekt starten“, erscheint unten im aufklappbaren Menü.',
        },
      },
    }),
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
}
