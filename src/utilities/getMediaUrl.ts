/**
 * Processes media resource URLs to ensure proper formatting and cache-busting.
 *
 * - Local paths and private Vercel Blob proxy paths (e.g.
 *   `/api/media/file/image.webp`) stay relative so Next.js image optimization
 *   treats them as local rather than fetching through `remotePatterns`.
 * - Payload appends a slash to file URLs because the site uses `trailingSlash`
 *   (`/api/media/file/image.webp/`). That path redirects, which the image
 *   optimizer does not follow, so the slash after a file extension is removed.
 * - Absolute URLs from public storage adapters are kept as-is.
 * - The optional cache tag is appended as a query parameter.
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  const cleaned = url.replace(/(\.[a-z0-9]{2,5})\/(?=$|[?#])/i, '$1')

  if (!cacheTag) return cleaned

  const separator = cleaned.includes('?') ? '&' : '?'

  return `${cleaned}${separator}${encodeURIComponent(cacheTag)}`
}
