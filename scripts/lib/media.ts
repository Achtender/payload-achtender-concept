import path from 'path'
import type { Payload } from 'payload'

import { decodeEntities, downloadFile, type WPMedia, wpFetchAll } from './wordpress'

/** `foo-600x338.avif` → `foo.avif`, `foo-scaled.jpg` → `foo.jpg` */
export const originalUploadUrl = (url: string) =>
  url.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1').replace(/-scaled(\.[a-z0-9]+)$/i, '$1')

const humanize = (filename: string) =>
  path
    .basename(filename, path.extname(filename))
    .replace(/[-_]+/g, ' ')
    .replace(/\b(ae|og)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Imports WordPress uploads into the Payload media collection on demand.
 * Files are only imported once: existing media are matched by file name.
 */
export class MediaImporter {
  private index = new Map<string, WPMedia>()
  private byId = new Map<number, WPMedia>()
  private imported = new Map<string, number>()
  public created = 0

  constructor(private payload: Payload) {}

  async loadIndex() {
    const items = await wpFetchAll<WPMedia>('media', {
      _fields: 'id,source_url,alt_text,title,mime_type,media_details',
    })
    for (const item of items) {
      this.index.set(originalUploadUrl(item.source_url), item)
      this.index.set(item.source_url, item)
      this.byId.set(item.id, item)
    }
    this.payload.logger.info(`WordPress media index: ${items.length} files`)
  }

  /** Returns the Payload media id for a WordPress media id. */
  async fromWordPressId(id: number | null | undefined, alt?: string): Promise<number | null> {
    if (!id) return null
    const item = this.byId.get(id)
    if (!item) {
      this.payload.logger.warn(`WordPress media ${id} not found`)
      return null
    }
    return this.fromUrl(item.source_url, alt)
  }

  /** Returns the Payload media id for an upload URL of the old site (resized URLs are fine). */
  async fromUrl(url: string | null | undefined, alt?: string): Promise<number | null> {
    if (!url) return null
    const sourceUrl = originalUploadUrl(url)
    const cached = this.imported.get(sourceUrl)
    if (cached) return cached

    const item = this.index.get(sourceUrl)
    // WordPress may store the original as `-scaled`, so download the exact file it knows.
    const downloadUrl = item?.source_url ?? sourceUrl
    const filename = decodeURIComponent(path.basename(new URL(downloadUrl).pathname))

    const existing = await this.payload.find({
      collection: 'media',
      where: { filename: { equals: filename } },
      limit: 1,
      depth: 0,
      pagination: false,
    })

    let id = existing.docs[0]?.id

    if (!id) {
      const altText =
        alt?.trim() ||
        decodeEntities(item?.alt_text).trim() ||
        decodeEntities(item?.title?.rendered).trim() ||
        humanize(filename) ||
        'Bild'

      const file = await downloadFile(downloadUrl)
        .catch((error) =>
          // Unknown file: fall back to the URL as it was used on the page.
          url !== downloadUrl ? downloadFile(url) : Promise.reject(error),
        )
        .catch((error: Error) => {
          this.payload.logger.warn(`  media skipped, ${error.message}`)
          return null
        })
      if (!file) return null
      const doc = await this.payload.create({
        collection: 'media',
        data: { alt: altText },
        file: {
          data: file.data,
          mimetype: item?.mime_type || file.mimetype,
          name: filename,
          size: file.data.length,
        },
        context: { disableRevalidate: true },
      })
      id = doc.id
      this.created += 1
      this.payload.logger.info(`  media: ${filename}`)
    }

    this.imported.set(sourceUrl, id)
    return id
  }
}
