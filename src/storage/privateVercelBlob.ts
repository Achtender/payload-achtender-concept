import type { Adapter } from '@payloadcms/plugin-cloud-storage/types'
import { getStorageFilePath } from '@payloadcms/plugin-cloud-storage/utilities'
import { del, get, put } from '@vercel/blob'
import { openAsBlob } from 'node:fs'
import path from 'node:path'
import type { TypeWithID } from 'payload'

const cacheControlMaxAge = 60 * 60 * 24 * 365

/**
 * Payload's official Vercel Blob adapter only supports public stores. This
 * adapter uses the same cloud-storage hooks but keeps `access: 'private'` and
 * authenticates every server-side Blob request with BLOB_READ_WRITE_TOKEN.
 * Files are served through Payload's /api/media/file/... route.
 */
export const privateVercelBlobAdapter =
  ({ token }: { token: string }): Adapter =>
  ({ collection, prefix = '' }) => {
    const storeId = token.split('_')[3]
    const baseUrl = `https://${storeId}.private.blob.vercel-storage.com`

    // Encode only the filename, matching the official adapter's URL shape.
    const buildBlobUrl = (storageFilePath: string) => {
      const directory = path.posix.dirname(storageFilePath)
      const filename = encodeURIComponent(path.posix.basename(storageFilePath))
      const key = directory === '.' ? filename : path.posix.join(directory, filename)

      return `${baseUrl}/${key}`
    }

    return {
      name: 'vercel-blob-private',
      clientUploads: false,
      requiresClientUploadReceipt: false,
      handleUpload: async ({ data, file, storageFilePath }) => {
        const body = file.tempFilePath ? await openAsBlob(file.tempFilePath) : file.buffer

        await put(storageFilePath, body, {
          access: 'private',
          addRandomSuffix: false,
          allowOverwrite: true,
          cacheControlMaxAge,
          contentType: file.mimeType,
          token,
        })

        return data
      },
      handleDelete: async ({ storageFilePath }) => {
        await del(buildBlobUrl(storageFilePath), { token })
      },
      staticHandler: async (req, { doc, params }) => {
        const storageFilePath = await getStorageFilePath({
          clientUploadContext: params.clientUploadContext,
          collection,
          collectionPrefix: prefix,
          doc: doc as ({ _objectKey?: string; prefix?: string } & TypeWithID) | undefined,
          filename: params.filename,
          prefixQueryParam:
            typeof req.query?.prefix === 'string' ? req.query.prefix : undefined,
          req,
          useCompositePrefixes: true,
        })

        const range = req.headers.get('range')
        const ifNoneMatch = req.headers.get('if-none-match')

        const result = await get(buildBlobUrl(storageFilePath), {
          access: 'private',
          token,
          ...(ifNoneMatch ? { ifNoneMatch } : {}),
          ...(range ? { headers: { Range: range } } : {}),
        })

        if (!result) {
          return new Response(null, { status: 404, statusText: 'Not Found' })
        }

        const headers = new Headers()

        if (result.blob.contentType) {
          headers.set('Content-Type', result.blob.contentType)
        }
        if (result.blob.contentDisposition) {
          headers.set('Content-Disposition', result.blob.contentDisposition)
        }
        if (result.blob.etag) {
          headers.set('ETag', result.blob.etag)
        }
        headers.set('Last-Modified', result.blob.uploadedAt.toUTCString())
        headers.set('Cache-Control', `public, max-age=${cacheControlMaxAge}`)

        if (result.statusCode === 304 || result.stream === null) {
          return new Response(null, { headers, status: 304 })
        }

        return new Response(result.stream, { headers, status: result.statusCode })
      },
    }
  }
