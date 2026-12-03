import Link from 'next/link'
import React from 'react'

import { ArrowIcon } from '@/components/ArrowLink'
import { CMSLink } from '@/components/Link'
import { imageSizes, Media } from '@/components/Media'
import type { FeatureGridBlock as FeatureGridBlockProps } from '@/payload-types'
import { resolveHref } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'
import { Badge, type BlockContext, Section } from '../ui'

type FeatureItem = NonNullable<FeatureGridBlockProps['items']>[number]

/**
 * Card with an image, used for the main offers. The title is the only link and covers the
 * whole card, so the card has one tab stop and a clear accessible name. The link label is
 * shown as a visual call to action below the text.
 */
function ImageCard({
  item,
  columns,
}: {
  item: FeatureItem
  columns: FeatureGridBlockProps['columns']
}) {
  const href = item.enableLink ? resolveHref(item.link) : null
  const isFile = item.link?.type === 'file'
  const newTab = Boolean(item.link?.newTab)
  const linkClassName =
    'after:absolute after:inset-0 after:content-[""] focus-visible:outline-none group-hover:text-primary'
  const linkProps = {
    className: linkClassName,
    target: newTab ? '_blank' : undefined,
    rel: newTab ? 'noopener noreferrer' : undefined,
  }

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col gap-6',
        // The focus ring of the stretched title link is drawn around the whole card.
        'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-foreground',
      )}
    >
      <div className="flex flex-1 flex-col items-start gap-3">
        {item.badge ? <Badge>{item.badge}</Badge> : null}
        <h3 className="page-h2-small">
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
        {item.text ? <p className="whitespace-pre-line text-base">{item.text}</p> : null}
        {href && item.link?.label ? (
          <span
            aria-hidden
            className="wp-link-button mt-auto gap-2.5 pt-2 transition-colors duration-200 group-hover:text-primary"
          >
            <span className="transition-transform duration-200 ease-in-out group-hover:rotate-45 group-has-[a:focus-visible]:rotate-45">
              <ArrowIcon />
            </span>
            <span>{item.link.label}</span>
          </span>
        ) : null}
      </div>

      {item.image ? (
        <div className="overflow-hidden bg-muted">
          <Media
            resource={item.image}
            alt=""
            imgClassName="aspect-video w-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            size={columns === '2' ? imageSizes.half : imageSizes.third}
          />
        </div>
      ) : null}
    </article>
  )
}

export function FeatureGridBlock({
  heading,
  intro,
  style,
  columns,
  items,
  tone,
}: FeatureGridBlockProps & { context: BlockContext }) {
  if (!items?.length) return null

  const gridColumns = columns === '2' ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
  const gridTextColumns = columns === '2' ? 'wp-post-text-columns' : 'md:grid-cols-2 lg:grid-cols-3';

  return (
    <Section tone={tone}>
      {heading || intro ? (
        <div className="wp-row">
          {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
          {intro ? <p className="max-w-3xl whitespace-pre-line text-base">{intro}</p> : null}
        </div>
      ) : null}

      <div className="wp-row">
        {style === 'imageCards' ? (
          <ul className={cn('grid grid-cols-1 gap-x-6 gap-y-10', gridColumns)}>
            {items.map((item, index) => (
              <li key={item.id ?? index} className="h-full">
                <ImageCard item={item} columns={columns} />
              </li>
            ))}
          </ul>
        ) : style === 'cards' ? (
          <ul className={cn('grid grid-cols-1 gap-6', gridTextColumns)}>
            {items.map((item, index) => {
              const href = item.enableLink ? resolveHref(item.link) : null
              return (
                <li key={item.id ?? index} className="h-full">
                  <article className="flex h-full flex-col gap-4 border-black">
                    <div className="flex flex-col items-start gap-2">
                      <h3 className="page-h2-small">
                        {href ? (
                          <Link href={href} className="underline-offset-4 hover:underline">
                            {item.title}
                          </Link>
                        ) : (
                          item.title
                        )}
                      </h3>
                      {item.badge ? <Badge>{item.badge}</Badge> : null}
                    </div>
                    {item.text ? (
                      <p className="whitespace-pre-line text-base">{item.text}</p>
                    ) : null}
                    {item.enableLink && item.link ? (
                      <CMSLink {...item.link} className="mt-auto" />
                    ) : null}
                  </article>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className={cn('grid grid-cols-1 gap-6', gridTextColumns)}>
            {items.map((item, index) => (
              <div key={item.id ?? index} className="flex flex-col gap-2">
                <div className="flex flex-col items-start gap-2">
                  {item.badge ? <Badge>{item.badge}</Badge> : null}
                  <h3 className="text-lg font-bold lg:text-xl">{item.title}</h3>
                </div>
                {item.text ? <p className="whitespace-pre-line text-base">{item.text}</p> : null}
                {item.enableLink && item.link ? <CMSLink {...item.link} /> : null}
              </div>
            ))}
          </div>
        )}
      </div>
    </Section>
  )
}
