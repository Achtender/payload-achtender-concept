import React from 'react'

import { CMSLink } from '@/components/Link'
import type { LinkButtonBlock as LinkButtonBlockProps } from '@/payload-types'

/** Link button inside a rich text, rendered outside the typography styles. */
export function LinkButtonBlock({ appearance, link }: LinkButtonBlockProps) {
  if (!link) return null

  return (
    <div className="not-prose my-8">
      {appearance === 'button' ? (
        <CMSLink
          {...link}
          appearance="plain"
          className="inline-flex min-h-11 w-max items-center rounded bg-primary px-5 text-base font-strong text-primary-foreground transition-colors hover:bg-primary/90"
        />
      ) : (
        <CMSLink {...link} />
      )}
    </div>
  )
}
