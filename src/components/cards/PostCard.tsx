import Link from 'next/link'
import React from 'react'

import { ArrowLink } from '@/components/ArrowLink'
import { imageSizes, Media } from '@/components/Media'
import type { Post } from '@/payload-types'
import { formatDate } from '@/utilities/formatDate'
import { toHref } from '@/utilities/paths'
import { cn } from '@/utilities/ui'

export const postMeta = (post: Pick<Post, 'publishedAt' | 'readingTime'>) =>
  [formatDate(post.publishedAt), post.readingTime ? `${post.readingTime} Min. Lesezeit` : null]
    .filter(Boolean)
    .join(' · ')

type Props = {
  post: Post
  aspect?: 'video' | 'square' | null
  /** Large card with image and text side by side. */
  featured?: boolean
  headingLevel?: 'h2' | 'h3'
}

export function PostCard({ post, aspect = 'video', featured = false, headingLevel = 'h3' }: Props) {
  const href = toHref(post.path)
  const Heading = headingLevel
  const meta = postMeta(post)

  return (
    <article
      className={cn('flex h-full flex-col gap-3', featured && 'md:grid md:grid-cols-12 md:gap-x-6')}
    >
      {post.heroImage ? (
        <Link
          href={href}
          aria-hidden
          tabIndex={-1}
          className={cn('block overflow-hidden', featured && 'md:col-span-6 lg:col-span-5')}
        >
          <Media
            resource={post.heroImage}
            alt=""
            imgClassName={cn(
              'w-full bg-muted object-cover',
              aspect === 'square' ? 'aspect-square' : 'aspect-video',
            )}
            size={featured ? imageSizes.half : imageSizes.card}
          />
        </Link>
      ) : null}

      <div className={cn('flex flex-1 flex-col gap-1', featured && 'md:col-span-6 lg:col-span-5')}>
        <Heading className="text-xl font-extrabold leading-tight">
          <Link href={href} className="line-clamp-2 hover:text-primary">
            {post.title}
          </Link>
        </Heading>
        {meta ? <p className="text-base text-muted-foreground">{meta}</p> : null}
        <ArrowLink href={href}>
          Lesen <span className="sr-only">: {post.title}</span>
        </ArrowLink>
      </div>
    </article>
  )
}
