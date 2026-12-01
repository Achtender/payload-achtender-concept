import React, { Fragment } from 'react'

import type { Props } from './types'

import { ImageMedia } from './ImageMedia'
import { VideoMedia } from './VideoMedia'

export const Media: React.FC<Props> = (props) => {
  const { className, htmlElement = 'div', resource } = props

  if (!resource || typeof resource !== 'object') return null

  const isVideo = resource.mimeType?.includes('video')
  const Tag = htmlElement || Fragment

  return (
    <Tag {...(htmlElement !== null ? { className } : {})}>
      {isVideo ? <VideoMedia {...props} /> : <ImageMedia {...props} />}
    </Tag>
  )
}

/** Common `sizes` presets matching the layout grid. */
export const imageSizes = {
  full: '(min-width: 1280px) 1280px, (min-width: 960px) 960px, 100vw',
  wide: '(min-width: 1280px) 1070px, (min-width: 960px) 800px, 100vw',
  half: '(min-width: 1280px) 640px, (min-width: 960px) 480px, 100vw',
  third: '(min-width: 1280px) 420px, (min-width: 960px) 320px, (min-width: 592px) 50vw, 100vw',
  card: '(min-width: 1280px) 25vw, (min-width: 960px) 33vw, (min-width: 592px) 50vw, 100vw',
}
