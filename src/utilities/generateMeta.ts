import type { Metadata } from 'next'

import { headlineToPlainText } from '@/components/RichText'
import type { Media } from '@/payload-types'
import { getMediaUrl } from './getMediaUrl'
import { getServerSideURL } from './getURL'
import { mergeOpenGraph } from './mergeOpenGraph'
import { toHref } from './paths'
import type { RouteMatch } from './resolveRoute'

const SITE_NAME = 'Achtender'

const imageUrl = (image: Media | number | null | undefined) => {
  if (!image || typeof image !== 'object') return undefined
  const url = getMediaUrl(image.sizes?.og?.url || image.url)
  if (!url) return undefined
  return /^https?:\/\//.test(url) ? url : `${getServerSideURL()}${url}`
}

/** Shortens text at a word boundary, e.g. for meta descriptions. */
const truncate = (text: string | null | undefined, maxLength: number) => {
  const value = (text || '').replace(/\s+/g, ' ').trim()
  if (value.length <= maxLength) return value
  const cut = value.slice(0, maxLength - 1)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), maxLength / 2)).replace(/[\s,;:–-]+$/, '')}…`
}

type Meta = {
  title?: string | null
  description?: string | null
  image?: Media | number | null
  noindex?: boolean | null
}

/** Builds the metadata for a resolved route. The title suffix comes from the root layout template. */
export const generateMeta = (match: RouteMatch | null): Metadata => {
  if (!match) return { title: 'Seite nicht gefunden', robots: { index: false } }

  const { doc } = match
  const meta: Meta = ('meta' in doc ? doc.meta : undefined) ?? {}
  const path = doc.path ?? '/'
  const canonical = toHref(path)

  let fallbackTitle = doc.title
  let fallbackDescription: string | null | undefined
  let fallbackImage: Media | number | null | undefined
  let noindex = Boolean(meta.noindex)

  switch (match.type) {
    case 'page': {
      const hero = match.doc.layout?.find((block) => block.blockType === 'hero')
      if (hero?.blockType === 'hero') {
        fallbackDescription =
          hero.textColumns?.[0]?.text ||
          (hero.variant === 'excerpt' ? headlineToPlainText(hero.title) : hero.tagline)
      }
      break
    }
    case 'post':
      fallbackDescription = match.doc.excerpt
      fallbackImage = match.doc.heroImage
      break
    case 'project':
      fallbackDescription = match.doc.excerpt
      fallbackImage = match.doc.coverImage
      break
    case 'category':
      fallbackTitle = match.doc.archiveTitle || match.doc.title
      fallbackDescription = match.doc.description
      noindex = true
      break
  }

  // The SEO plugin generates titles with the site name already appended.
  const metaTitle = meta.title?.replace(new RegExp(`\\s*[–|-]\\s*${SITE_NAME}$`), '')
  const title = metaTitle || fallbackTitle
  const description = meta.description || truncate(fallbackDescription, 160) || undefined
  const ogImage = imageUrl(meta.image ?? fallbackImage)
  const isHome = path === '/'
  const pageNumber = match.type === 'category' ? match.pageNumber : 1

  return {
    // The home page uses its full title, all other pages get the " – Achtender" suffix.
    title: isHome ? { absolute: title } : pageNumber > 1 ? `${title} – Seite ${pageNumber}` : title,
    description,
    alternates: { canonical },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: mergeOpenGraph({
      type: match.type === 'post' ? 'article' : 'website',
      title: isHome ? title : `${title} – ${SITE_NAME}`,
      description,
      url: canonical,
      images: ogImage ? [{ url: ogImage }] : undefined,
    }),
  }
}
