import type { Payload } from 'payload'

import { normalizePath } from '../../src/utilities/paths'
import type { MediaImporter } from './media'
import type { LexicalValue, RichTextConverter } from './richtext'
import { WORDPRESS_URL } from './wordpress'

export type LinkValue = {
  type: 'reference' | 'custom'
  reference?: { relationTo: 'pages' | 'posts' | 'projects'; value: number }
  url?: string
  label?: string
  newTab?: boolean
}

/** Helpers that the seed content uses to build block data. */
export class ContentContext {
  forms = new Map<string, number>()

  constructor(
    public payload: Payload,
    public media: MediaImporter,
    private richText: RichTextConverter,
  ) {}

  /** Rich text from HTML. */
  rt(html: string, editor: 'default' | 'simple' | 'article' = 'default'): Promise<LexicalValue> {
    return this.richText.fromHTML(html, editor)
  }

  /** Headline value, one entry per line. `<em>` marks italic words. */
  headline(...lines: string[]): Promise<LexicalValue> {
    return this.richText.fromHTML(lines.map((line) => `<p>${line}</p>`).join(''), 'headline')
  }

  /** Media id for an upload URL of the old site. */
  async img(url: string, alt?: string): Promise<number> {
    const id = await this.media.fromUrl(
      url.startsWith('http') ? url : `${WORDPRESS_URL}${url}`,
      alt,
    )
    if (!id) throw new Error(`Image could not be imported: ${url}`)
    return id
  }

  /**
   * Link to a path of the new site (resolved to the page, post or project if one
   * exists, so the link follows renames) or to an external URL.
   */
  async link(
    target: string,
    label?: string,
    options: { newTab?: boolean } = {},
  ): Promise<LinkValue> {
    const isInternal = target.startsWith('/') && !target.startsWith('//')
    const [pathname, hash] = target.split('#')

    if (isInternal && !hash) {
      const path = normalizePath(pathname)
      for (const collection of ['pages', 'posts', 'projects'] as const) {
        const { docs } = await this.payload.find({
          collection,
          where: { path: { equals: path } },
          limit: 1,
          depth: 0,
          pagination: false,
          draft: true,
        })
        if (docs[0]) {
          return {
            type: 'reference',
            reference: { relationTo: collection, value: docs[0].id },
            label,
            newTab: options.newTab ?? false,
          }
        }
      }
      this.payload.logger.warn(`Link target not found, using a custom URL: ${target}`)
    }

    return {
      type: 'custom',
      url: isInternal && !target.endsWith('/') && !hash ? `${target}/` : target,
      label,
      newTab: options.newTab ?? !isInternal,
    }
  }

  /** Rows for a `linkArray` field. */
  async links(...items: Array<[target: string, label: string]>) {
    return Promise.all(
      items.map(async ([target, label]) => ({ link: await this.link(target, label) })),
    )
  }

  /** Id of a document by path, e.g. for manual selections in feeds. */
  async idByPath(collection: 'pages' | 'posts' | 'projects', path: string): Promise<number> {
    const { docs } = await this.payload.find({
      collection,
      where: { path: { equals: normalizePath(path) } },
      limit: 1,
      depth: 0,
      pagination: false,
      draft: true,
    })
    if (!docs[0]) throw new Error(`${collection} not found: ${path}`)
    return docs[0].id
  }

  async categoryId(path: string): Promise<number> {
    const { docs } = await this.payload.find({
      collection: 'categories',
      where: { path: { equals: normalizePath(path) } },
      limit: 1,
      depth: 0,
      pagination: false,
    })
    if (!docs[0]) throw new Error(`Category not found: ${path}`)
    return docs[0].id
  }

  form(key: string): number {
    const id = this.forms.get(key)
    if (!id) throw new Error(`Form not found: ${key}`)
    return id
  }
}

export type Block = Record<string, unknown> & { blockType: string }

export type PageSpec = {
  path: string
  title: string
  /** SEO fields; by default they are taken from Slim SEO in WordPress. */
  meta?: { title?: string; description?: string; noindex?: boolean }
  /** WordPress page slug to read Slim SEO data from (defaults to the last path segment). */
  wpSlug?: string
  showProjectCta?: boolean
  status?: 'published' | 'draft'
  layout: (ctx: ContentContext) => Promise<Block[]>
}
