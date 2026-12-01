import Link from 'next/link'
import React from 'react'

import { CMSLink } from '@/components/Link'
import type { FeatureGridBlock as FeatureGridBlockProps } from '@/payload-types'
import { resolveHref } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'
import { Badge, type BlockContext, Section } from '../ui'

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

  return (
    <Section tone={tone}>
      {heading || intro ? (
        <div className="wp-row">
          {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
          {intro ? <p className="max-w-3xl whitespace-pre-line text-base">{intro}</p> : null}
        </div>
      ) : null}

      <div className="wp-row">
        {style === 'cards' ? (
          <ul className={cn('grid grid-cols-1 gap-0 border-t border-black', gridColumns)}>
            {items.map((item, index) => {
              const href = item.enableLink ? resolveHref(item.link) : null
              return (
                <li key={item.id ?? index} className="h-full">
                  <article className="flex h-full flex-col gap-4 border-b border-black py-6 md:p-8 md:pl-0">
                    <div className="flex flex-col items-start gap-2">
                      <h3 className="text-2xl font-bold leading-tight md:text-3xl">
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
          <div className={cn('grid grid-cols-1 gap-6', gridColumns)}>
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
