import { toHref } from './paths'

type LinkedDocument = { path?: string | null } | number | string | null | undefined

export type LinkData = {
  type?: 'reference' | 'custom' | null
  newTab?: boolean | null
  reference?: {
    relationTo: string
    value: LinkedDocument
  } | null
  url?: string | null
  label?: string | null
}

/** Returns the href of a link field value, or null if it can't be resolved. */
export const resolveHref = (link: LinkData | null | undefined): string | null => {
  if (!link) return null

  if (link.type === 'reference') {
    const value = link.reference?.value
    if (value && typeof value === 'object' && value.path) return toHref(value.path)
    return null
  }

  return link.url?.trim() || null
}

export const isExternalHref = (href: string) => /^(https?:)?\/\//.test(href)
