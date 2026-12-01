import type React from 'react'
import { notFound, permanentRedirect, redirect } from 'next/navigation'

import { getRedirects } from '@/utilities/getRedirects'
import { normalizePath, toHref } from '@/utilities/paths'

interface Props {
  disableNotFound?: boolean
  url: string
}

/** Applies redirects from the "Weiterleitungen" collection, otherwise shows the 404 page. */
export const PayloadRedirects: React.FC<Props> = async ({ disableNotFound, url }) => {
  const redirects = await getRedirects()
  const path = normalizePath(url)
  const item = redirects.find((entry) => normalizePath(entry.from) === path)

  if (item) {
    let target: string | null = null

    if (item.to?.type === 'custom' && item.to.url) {
      target = item.to.url
    } else {
      const value = item.to?.reference?.value
      if (value && typeof value === 'object' && 'path' in value) {
        target = toHref(value.path as string)
      }
    }

    if (target && normalizePath(target) !== path) {
      if (item.type === '302') redirect(target)
      permanentRedirect(target)
    }
  }

  if (disableNotFound) return null

  notFound()
}
