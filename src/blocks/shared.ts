import type { Field, SelectField, TextField } from 'payload'

/** Optional HTML id so a section can be linked directly, e.g. /agentur/#unser-team */
export const anchorField: TextField = {
  name: 'anchor',
  type: 'text',
  label: 'Anker-ID',
  admin: {
    position: 'sidebar',
    description: 'Optional, z. B. „unser-team“ für Links auf /agentur/#unser-team',
  },
  validate: (value: string | null | undefined) =>
    !value || /^[A-Za-z][\w-]*$/.test(value)
      ? true
      : 'Nur Buchstaben, Ziffern, „-“ und „_“, beginnend mit einem Buchstaben.',
}

export const tones = {
  none: { label: 'Weiß', value: 'none' },
  cream: { label: 'Creme', value: 'cream' },
  mint: { label: 'Mint', value: 'mint' },
  yellow: { label: 'Gelb', value: 'yellow' },
  dark: { label: 'Schwarz', value: 'dark' },
} as const

export type Tone = keyof typeof tones

export const toneField = (
  allowed: Tone[] = ['none', 'cream', 'mint', 'yellow', 'dark'],
  defaultValue: Tone = 'none',
): SelectField => ({
  name: 'tone',
  type: 'select',
  label: 'Hintergrund',
  defaultValue,
  options: allowed.map((tone) => tones[tone]),
  admin: {
    position: 'sidebar',
  },
})

export const headingField = (overrides: Partial<TextField> = {}): TextField =>
  ({
    name: 'heading',
    type: 'text',
    label: 'Überschrift',
    ...overrides,
  }) as TextField

/** Adds the anchor field to every block. */
export const withAnchor = (fields: Field[]): Field[] => [...fields, anchorField]
