'use client'

import { useRowLabel } from '@payloadcms/ui'

type LinkRow = {
  link?: {
    label?: string | null
    url?: string | null
  }
}

/** Shows the link label (or URL) as the row title of link arrays in the admin panel. */
export const LinkRowLabel = () => {
  const { data, rowNumber } = useRowLabel<LinkRow>()
  const label = data?.link?.label || data?.link?.url
  const number = typeof rowNumber === 'number' ? String(rowNumber + 1).padStart(2, '0') : ''

  return <span>{label ? `${number} · ${label}` : `Link ${number}`}</span>
}

type TitledRow = {
  title?: string | null
  name?: string | null
  label?: string | null
  heading?: string | null
}

/** Generic row label that shows the `title`, `name`, `label` or `heading` of an array row. */
export const TitleRowLabel = () => {
  const { data, rowNumber } = useRowLabel<TitledRow>()
  const label = data?.title || data?.name || data?.heading || data?.label
  const number = typeof rowNumber === 'number' ? String(rowNumber + 1).padStart(2, '0') : ''

  return <span>{label ? `${number} · ${label}` : `Eintrag ${number}`}</span>
}
