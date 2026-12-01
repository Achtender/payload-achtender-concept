import type { PayloadRequest } from 'payload'

import type { PreviewSearchParams } from '@/app/(frontend)/next/preview/route'
import { toHref } from './paths'

type Props = {
  /** The computed `path` field of the document. */
  path: string | null | undefined
  req: PayloadRequest
}

/** URL of the draft preview for a document, used by live preview and the preview button. */
export const generatePreviewPath = ({ path }: Props) => {
  if (!path) return null

  const encodedParams = new URLSearchParams({
    path: encodeURI(toHref(path)),
    previewSecret: process.env.PREVIEW_SECRET || '',
  } satisfies PreviewSearchParams)

  return `/next/preview?${encodedParams.toString()}`
}
