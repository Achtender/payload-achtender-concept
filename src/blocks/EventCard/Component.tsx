import React from 'react'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import type { EventCardBlock as EventCardBlockProps } from '@/payload-types'
import type { BlockContext } from '../ui'

/** "Nächstes Linsenessen – sei dabei!" card (from the previous Linsen page). */
export function EventCardBlock({
  heading,
  dates,
  text,
  highlight,
  highlightText,
  link,
  image,
}: EventCardBlockProps & { context: BlockContext }) {
  return (
    <section className="wp-section">
      <div className="wp-row">
        <div className="paper bg-tone-mint p-8">
          <div className="relative flex flex-col gap-8 md:h-[440px] lg:h-[500px]">
            <div className="left-0 top-0 md:absolute md:max-w-[360px]">
              {dates ? (
                <p className="whitespace-pre-line text-2xl font-heading font-bold leading-[1.2em]">
                  {dates}
                </p>
              ) : null}
            </div>

            {image ? (
              <Media
                resource={image}
                alt=""
                className="place-self-center md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                imgClassName="h-auto w-full max-w-96 object-contain md:h-72 md:w-72 lg:h-96 lg:w-96"
                size="(min-width: 1280px) 384px, (min-width: 960px) 288px, 100vw"
              />
            ) : null}

            <div className="right-0 top-0 flex w-full flex-col gap-6 md:absolute md:max-w-[300px]">
              {highlight ? <p className="text-5xl font-heading font-bold">{highlight}</p> : null}
              {highlightText ? (
                <p className="whitespace-pre-line text-2xl font-heading font-bold">
                  {highlightText}
                </p>
              ) : null}
              {link ? <CMSLink {...link} /> : null}
            </div>

            <div className="bottom-0 left-0 w-full md:absolute md:max-w-[300px]">
              <h2 className="text-4xl font-bold md:text-5xl">{heading}</h2>
            </div>

            {text ? (
              <div className="bottom-0 right-0 w-full md:absolute md:max-w-[300px]">
                <p className="whitespace-pre-line text-base">{text}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
