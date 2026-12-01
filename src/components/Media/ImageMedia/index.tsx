import type { StaticImageData } from 'next/image'

import NextImage from 'next/image'
import React from 'react'

import type { Props as MediaProps } from '../types'

import { cn } from '@/utilities/ui'
import { getMediaUrl } from '@/utilities/getMediaUrl'

/**
 * Renders a Payload media document with next/image.
 *
 * Local storage and the private Vercel Blob adapter both serve files from
 * `/api/media/file/...`, which `images.localPatterns` allows, so Next.js
 * optimises the images without a remote fetch.
 */
export const ImageMedia: React.FC<MediaProps> = (props) => {
  const {
    alt: altFromProps,
    fill,
    pictureClassName,
    imgClassName,
    priority,
    resource,
    size,
    src: srcFromProps,
    loading: loadingFromProps,
    quality,
  } = props

  let width: number | undefined
  let height: number | undefined
  let alt = altFromProps
  let src: StaticImageData | string = srcFromProps || ''
  let objectPosition: string | undefined

  if (!src && resource && typeof resource === 'object') {
    const {
      alt: altFromResource,
      height: fullHeight,
      url,
      width: fullWidth,
      focalX,
      focalY,
    } = resource

    width = fullWidth ?? undefined
    height = fullHeight ?? undefined
    alt = altFromProps ?? altFromResource ?? ''
    src = getMediaUrl(url, resource.updatedAt)

    if (typeof focalX === 'number' && typeof focalY === 'number') {
      objectPosition = `${focalX}% ${focalY}%`
    }
  }

  if (!src) return null

  const loading = loadingFromProps || (!priority ? 'lazy' : undefined)

  return (
    <picture className={cn(pictureClassName)}>
      <NextImage
        alt={alt || ''}
        className={cn(imgClassName)}
        fill={fill}
        height={!fill ? height : undefined}
        priority={priority}
        quality={quality ?? 75}
        loading={loading}
        sizes={size ?? '100vw'}
        src={src}
        style={objectPosition ? { objectPosition } : undefined}
        width={!fill ? width : undefined}
      />
    </picture>
  )
}
