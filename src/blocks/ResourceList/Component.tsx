import Link from 'next/link'
import React from 'react'

import { ArrowIcon } from '@/components/ArrowLink'
import { Media } from '@/components/Media'
import type { ResourceListBlock as ResourceListBlockProps } from '@/payload-types'
import { resolveHref } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'
import { type BlockContext, Section } from '../ui'

type ResourceItem = NonNullable<ResourceListBlockProps['items']>[number]

const fileTypeLabel = (mimeType?: string | null) => {
  if (!mimeType) return null
  if (mimeType === 'application/pdf') return 'PDF'
  if (mimeType.startsWith('image/')) return 'Bild'
  if (mimeType.startsWith('video/')) return 'Video'
  return mimeType.split('/').pop()?.toUpperCase() ?? null
}

const fileSizeLabel = (bytes?: number | null) => {
  if (!bytes) return null
  const format = (value: number) =>
    new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 }).format(value)
  return bytes >= 1024 * 1024
    ? `${format(bytes / (1024 * 1024))} MB`
    : `${format(Math.max(1, bytes / 1024))} KB`
}

/** Manual meta text, or file type and size for linked files ("PDF · 1,2 MB"). */
const metaOf = (item: ResourceItem) => {
  if (item.meta) return item.meta
  const file = item.link?.type === 'file' ? item.link.file : null
  if (!file || typeof file !== 'object') return null
  return [fileTypeLabel(file.mimeType), fileSizeLabel(file.filesize)].filter(Boolean).join(' · ')
}

function ResourceRow({ item, id }: { item: ResourceItem; id: string }) {
  const href = resolveHref(item.link)
  const meta = metaOf(item)
  const isFile = item.link?.type === 'file'
  const newTab = Boolean(item.link?.newTab)
  const descriptionId = `${id}-description`
  const hasDescription = Boolean(item.description || meta)

  const linkProps = {
    className:
      'after:absolute after:inset-0 after:content-[""] focus-visible:outline-none group-hover:text-primary',
    target: newTab ? '_blank' : undefined,
    rel: newTab ? 'noopener noreferrer' : undefined,
    'aria-describedby': hasDescription ? descriptionId : undefined,
  }

  return (
    <article
      className={cn(
        'group relative flex min-h-21 items-start gap-4 py-6 md:gap-6',
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-foreground',
      )}
    >
      {item.image ? (
        <div className="w-24 shrink-0 overflow-hidden bg-muted sm:w-32 md:w-40">
          <Media
            resource={item.image}
            alt=""
            imgClassName="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            size="(min-width: 800px) 160px, 128px"
          />
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="page-h3">
          {href ? (
            isFile ? (
              <a href={href} {...linkProps}>
                {item.title}
              </a>
            ) : (
              <Link href={href} {...linkProps}>
                {item.title}
              </Link>
            )
          ) : (
            item.title
          )}
        </h3>
        {hasDescription ? (
          <div id={descriptionId} className="flex flex-col gap-1">
            {item.description ? (
              <p className="whitespace-pre-line text-base">{item.description}</p>
            ) : null}
            {meta ? <p className="text-base text-muted-foreground">{meta}</p> : null}
          </div>
        ) : null}
      </div>

      {href ? (
        <span
          aria-hidden
          className="mt-1.5 shrink-0 transition-transform duration-200 ease-in-out group-hover:rotate-45 group-has-[a:focus-visible]:rotate-45 motion-reduce:transition-none"
        >
          <ArrowIcon size={16} />
        </span>
      ) : null}
    </article>
  )
}

export function ResourceListBlock({
  heading,
  intro,
  items,
  tone,
  context,
}: ResourceListBlockProps & { context: BlockContext }) {
  if (!items?.length) return null

  return (
    <Section tone={tone}>
      <div className="wp-row">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5 xl:col-span-4">
            {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
            {intro ? <p className="max-w-xl whitespace-pre-line text-base">{intro}</p> : null}
          </div>
          <ul className="border-t border-foreground lg:col-span-7 xl:col-span-8">
            {items.map((item, index) => {
              const id = `resource-${context.index}-${index}`
              return (
                <li key={item.id ?? id} className="border-b border-foreground">
                  <ResourceRow item={item} id={id} />
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}
