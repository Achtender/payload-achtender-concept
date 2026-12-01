import React from 'react'

import { HintScrollDown } from '@/components/brand/HintScrollDown'
import { HintStartProject } from '@/components/brand/HintStartProject'
import { PageBackground } from '@/components/brand/PageBackground'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import RichText, { HeadlineText, hasRichText } from '@/components/RichText'
import type { HeroBlock as HeroBlockProps } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobals'
import { resolveHref } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'
import type { BlockContext } from '../ui'

type Props = HeroBlockProps & { context: BlockContext }

const titleClassName: Record<HeroBlockProps['variant'], string> = {
  display: 'page-text-display -ml-1.5',
  dense: 'page-h1-dense',
  excerpt: 'page-h1-excerpt',
  home: 'pb-0 md:pb-50 lg:pb-64',
}

export async function HeroBlock(props: Props) {
  const settings = await getGlobal('settings', 1)
  const badgeHref = resolveHref(settings.projectBadgeLink) ?? '/projekt-starten/'

  if (props.variant === 'home') {
    return <HomeHero {...props} badgeHref={badgeHref} />
  }

  const { variant, title, textColumns, aside, showProjectBadge, background, context } = props
  const breadcrumbs = context.breadcrumbs ?? []
  const hasAside = hasRichText(aside)

  const heading = (
    <div className="wp-row">
      <div className="relative grid grid-cols-2 gap-8 md:grid-cols-12">
        <div
          className={cn(
            'col-span-2',
            hasAside ? 'md:col-span-8 lg:col-span-9' : 'md:col-span-10 lg:col-span-9',
          )}
        >
          <h1 className={titleClassName[variant]}>
            <HeadlineText data={title} />
          </h1>
        </div>
        {showProjectBadge ? (
          <HintStartProject href={badgeHref} className="hidden md:block" />
        ) : null}
        {hasAside ? (
          <div className="col-span-2 flex min-h-full flex-col justify-end md:col-span-4 lg:col-span-3">
            <RichText data={aside} />
          </div>
        ) : null}
      </div>
    </div>
  )

  const columns = textColumns?.length ? (
    <div className="wp-row mt-2.5">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {textColumns.map((column, index) => (
          <p key={column.id ?? index} className="whitespace-pre-line text-base">
            {column.text}
          </p>
        ))}
      </div>
    </div>
  ) : null

  if (background === 'mint') {
    return (
      <>
        <div className="wp-section pb-0">
          <div className="wp-row">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        </div>
        <div className="wp-section">
          <div className="page-bg-form-card relative flex min-h-80 w-full flex-col items-center justify-center gap-6 overflow-hidden py-20">
            <PageBackground variant="form-card" />
            <div className="relative z-0 flex w-full flex-col items-center gap-6">
              {heading}
              {columns}
            </div>
          </div>
        </div>
      </>
    )
  }

  if (background === 'cream') {
    return (
      <div className="wp-section pt-0!">
        <div className="page-bg-header relative -mt-20 flex w-full flex-col items-center pt-20 pb-10">
          <PageBackground variant="header" />
          <div className="wp-section relative z-0">
            <div className="wp-row">
              <Breadcrumbs items={breadcrumbs} />
            </div>
            {heading}
            {columns}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="wp-section">
      <div className="wp-row">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      {heading}
      {columns}
    </div>
  )
}

/** The large header of the home page with background gradient and scroll hint. */
function HomeHero({ title, tagline, showProjectBadge, badgeHref }: Props & { badgeHref: string }) {
  return (
    <>
      <div className="wp-section pt-0!">
        <div className="page-bg-header relative -mt-20 w-full pt-20">
          <PageBackground variant="header" />
          <div className="wp-section" aria-hidden>
            <div className="wp-row">
              <div className="mt-8 h-5 md:mt-10 lg:mt-24" />
            </div>
          </div>

          <div className="wp-section py-0!">
            <div className="relative flex w-full flex-col items-center">
              <div className="wp-row">
                <div className="page-header-height relative flex min-h-100 flex-col justify-center">
                  <h1 className={titleClassName.home}>
                    <HeadlineText data={title} lineClassName="page-text-display-xl" />
                  </h1>

                  <div className="hidden sm:block">
                    <HintScrollDown />
                  </div>

                  {tagline ? (
                    <div className="inset-0 top-auto flex w-full flex-col py-10 pl-0 sm:pl-18 md:absolute md:pl-0">
                      <div className="grid grid-cols-2 md:grid-cols-12">
                        <div className="col-span-2 flex min-h-full flex-col gap-7 pb-10 md:col-span-7 md:col-start-6 md:pb-0 lg:col-span-5 lg:col-start-8">
                          <p className="whitespace-pre-line text-xl font-semibold italic md:text-2xl md:font-medium">
                            {tagline}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showProjectBadge ? (
        <div className="wp-section pb-0!">
          <div className="wp-row">
            <div className="relative w-full">
              <HintStartProject href={badgeHref} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
