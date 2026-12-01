/**
 * Processes media resource URLs to ensure proper formatting and cache-busting.
 *
 * - Local paths and private Vercel Blob proxy paths (e.g.
 *   `/api/media/file/image.webp`) stay relative so Next.js image optimization
 *   treats them as local rather than fetching through `remotePatterns`.
 * - Absolute URLs from public storage adapters are kept as-is.
 * - The optional cache tag is appended as a query parameter.
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  if (!cacheTag) return url

  const separator = url.includes('?') ? '&' : '?'

  return `${url}${separator}${encodeURIComponent(cacheTag)}`
}
