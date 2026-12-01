/**
 * Minimal client for the public WordPress REST API of the old site.
 */
export const WORDPRESS_URL = (process.env.WORDPRESS_URL || 'https://achtender.com').replace(
  /\/$/,
  '',
)

const headers = { 'User-Agent': 'AchtenderPayloadMigration/1.0', Accept: 'application/json' }

export async function wpFetch<T>(endpoint: string, params: Record<string, string | number> = {}) {
  const url = new URL(`${WORDPRESS_URL}/wp-json/wp/v2/${endpoint.replace(/^\//, '')}`)
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, String(value)))

  const response = await fetch(url, { headers })
  if (!response.ok) {
    throw new Error(`WordPress request failed (${response.status}): ${url}`)
  }

  return {
    data: (await response.json()) as T,
    totalPages: Number(response.headers.get('x-wp-totalpages') || 1),
  }
}

/** Loads all items of a collection endpoint, following the pagination. */
export async function wpFetchAll<T>(
  endpoint: string,
  params: Record<string, string | number> = {},
) {
  const items: T[] = []
  let page = 1
  let totalPages = 1

  do {
    const result = await wpFetch<T[]>(endpoint, { per_page: 100, ...params, page })
    items.push(...result.data)
    totalPages = result.totalPages
    page += 1
  } while (page <= totalPages)

  return items
}

/** Downloads a file (e.g. an upload) as a Buffer. */
export async function downloadFile(url: string) {
  const response = await fetch(url, { headers: { 'User-Agent': headers['User-Agent'] } })
  if (!response.ok) throw new Error(`Download failed (${response.status}): ${url}`)
  return {
    data: Buffer.from(await response.arrayBuffer()),
    mimetype: response.headers.get('content-type')?.split(';')[0] || 'application/octet-stream',
  }
}

export const decodeEntities = (value: string | null | undefined) =>
  (value || '')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#039;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')

export const stripTags = (html: string | null | undefined) =>
  decodeEntities((html || '').replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim()

// ---------------------------------------------------------------------------
// Types of the REST responses (only the fields that are used)

export type WPRendered = { rendered: string }

export type WPImage = {
  ID: number
  id: number
  url: string
  alt: string
  title: string
  width?: number
  height?: number
}

export type WPLink = { title: string; url: string; target: string }

export type WPMedia = {
  id: number
  source_url: string
  alt_text: string
  title: WPRendered
  mime_type: string
  media_details?: { width?: number; height?: number }
}

export type WPTerm = {
  id: number
  name: string
  slug: string
  parent: number
  description?: string
}

export type WPSlimSeo = { title?: string; description?: string; noindex?: boolean }

export type WPPost = {
  id: number
  slug: string
  date: string
  modified: string
  title: WPRendered
  content: WPRendered
  excerpt: WPRendered
  featured_media: number
  categories: number[]
  meta?: { slim_seo?: WPSlimSeo }
}

export type WPPage = {
  id: number
  slug: string
  parent: number
  title: WPRendered
  content: WPRendered
  meta?: { slim_seo?: WPSlimSeo }
}

export type WPFlexibleRow = { acf_fc_layout: string; [key: string]: unknown }

export type WPReference = {
  id: number
  slug: string
  date: string
  title: WPRendered
  excerpt: WPRendered
  featured_media: number
  tags: number[]
  acf?: {
    ae_flexible?: WPFlexibleRow[] | null
    ae_flexible_source?: { formatted_value?: WPFlexibleRow[] | false }
  }
  meta?: { slim_seo?: WPSlimSeo }
}

export type WPCustomer = {
  id: number
  slug: string
  title: WPRendered
  acf?: {
    ae_customer_logo?: WPImage | false
    ae_customer_name?: string
    ae_customer_link?: string
    ae_customer_location?: string
  }
}
