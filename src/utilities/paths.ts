/** Slug of the page that is served at `/`. */
export const HOME_SLUG = 'home'

/** Base path of project detail pages, e.g. `/referenzen/dh-gartenbau/`. */
export const PROJECTS_BASE_PATH = '/referenzen'

/** Segment used for paginated archives, e.g. `/aktuelles/blog/page/2/`. */
export const PAGINATION_SEGMENT = 'page'

/**
 * Normalises a path to the stored form: leading slash, no trailing slash,
 * `/` for the home page.
 */
export const normalizePath = (path: string | null | undefined): string => {
  if (!path) return '/'
  const trimmed = path
    .trim()
    .replace(/\/{2,}/g, '/')
    .replace(/\/+$/, '')
  if (!trimmed) return '/'
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`
}

/** Joins path segments to a normalised path. */
export const joinPath = (...segments: Array<string | null | undefined>): string =>
  normalizePath(
    segments
      .filter((segment): segment is string => Boolean(segment && segment !== '/'))
      .map((segment) => segment.replace(/^\/+|\/+$/g, ''))
      .join('/'),
  )

/** The site uses trailing slashes (like the previous WordPress site). */
export const toHref = (path: string | null | undefined): string => {
  const normalized = normalizePath(path)
  return normalized === '/' ? '/' : `${normalized}/`
}

const transliterations: Record<string, string> = {
  ä: 'ae',
  ö: 'oe',
  ü: 'ue',
  Ä: 'ae',
  Ö: 'oe',
  Ü: 'ue',
  ß: 'ss',
}

/** URL-safe slug that transliterates German umlauts (ä → ae, ß → ss). */
export const slugify = (value: string | null | undefined): string =>
  (value || '')
    .replace(/[äöüÄÖÜß]/g, (char) => transliterations[char] || char)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, '-und-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
