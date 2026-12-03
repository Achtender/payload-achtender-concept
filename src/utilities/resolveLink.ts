import { getMediaUrl } from './getMediaUrl'
import { toHref } from './paths'

type LinkedDocument = { path?: string | null } | number | string | null | undefined

type LinkedFile = { url?: string | null } | number | string | null | undefined

export type LinkData = {
  type?: 'reference' | 'custom' | 'file' | null
  newTab?: boolean | null
  reference?: {
    relationTo: string
    value: LinkedDocument
  } | null
  url?: string | null
  file?: LinkedFile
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

  if (link.type === 'file') {
    const file = link.file
    if (file && typeof file === 'object' && file.url) return getMediaUrl(file.url) || null
    return null
  }

  return link.url?.trim() || null
}

export const isExternalHref = (href: string) => /^(https?:)?\/\//.test(href)
