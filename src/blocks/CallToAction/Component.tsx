import React from 'react'

import { ArrowLink } from '@/components/ArrowLink'
import { PageBackground } from '@/components/brand/PageBackground'
import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import type { CallToActionBlock as CallToActionBlockProps } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobals'
import { cn } from '@/utilities/ui'
import type { BlockContext } from '../ui'

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

/** "Bereit für den nächsten Schritt?" – texts default to the company settings. */
export async function CallToActionBlock({
  tone,
  useDefaults,
  heading,
  text,
  links,
  showContact,
  context,
}: CallToActionBlockProps & { context: BlockContext }) {
  const settings = await getGlobal('settings', 1)
  const defaults = settings.projectCta

  const title = useDefaults ? defaults?.heading : heading
  const body = useDefaults ? defaults?.text : text
  const linkRows = useDefaults
    ? defaults?.link
      ? [{ id: 'default', link: defaults.link }]
      : []
    : (links ?? [])

  const isDark = tone !== 'light'
  const headingId = `cta-${context.index}`
  // `!` because `.wp-link-button` sets the text colour as well.
  const linkClassName = isDark ? 'text-white! hover:text-white/70!' : undefined

  return (
    <div className={cn('wp-section pb-0!', isDark && '-mb-10')}>
      <section
        aria-labelledby={title ? headingId : undefined}
        className={cn(
          'wp-section relative overflow-hidden py-20!',
          isDark ? 'bg-black text-white' : 'page-bg-header',
        )}
      >
        {!isDark ? <PageBackground variant="call-to-action" /> : null}

        {title ? (
          <div className="wp-row z-0">
            <h2 id={headingId} className="page-h2-balance">
              {title}
            </h2>
          </div>
        ) : null}

        <div className="wp-row z-0">
          <div className="flex flex-col gap-4">
            {body ? (
              <div className="grid grid-cols-2 gap-6 md:grid-cols-12">
                <div className="col-span-2 md:col-span-8 lg:col-span-6">
                  <RichText data={body} className={cn(isDark && 'prose-invert')} />
                </div>
              </div>
            ) : null}

            <div className="flex flex-row flex-wrap items-center gap-x-9 gap-y-2">
              {linkRows.map((row, index) =>
                row.link ? (
                  <CMSLink key={row.id ?? index} {...row.link} className={linkClassName} />
                ) : null,
              )}
              {showContact && settings.phone ? (
                <ArrowLink href={telHref(settings.phone)} className={linkClassName}>
                  {settings.phone}
                </ArrowLink>
              ) : null}
              {showContact && settings.email ? (
                <ArrowLink href={`mailto:${settings.email}`} className={linkClassName}>
                  {settings.email}
                </ArrowLink>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
