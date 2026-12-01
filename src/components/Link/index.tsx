import Link from 'next/link'
import React from 'react'

import { ArrowLink } from '@/components/ArrowLink'
import { resolveHref, type LinkData } from '@/utilities/resolveLink'

type CMSLinkProps = LinkData & {
  appearance?: 'arrow' | 'plain'
  children?: React.ReactNode
  className?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

/** Renders a `link` field value from Payload. */
export const CMSLink: React.FC<CMSLinkProps> = ({
  appearance = 'arrow',
  children,
  className,
  label,
  newTab,
  onClick,
  ...link
}) => {
  const href = resolveHref({ ...link, label, newTab })
  if (!href) return null

  const content = children ?? label

  if (appearance === 'arrow') {
    return (
      <ArrowLink href={href} newTab={newTab} className={className} onClick={onClick}>
        {content}
      </ArrowLink>
    )
  }

  return (
    <Link
      href={href}
      className={className}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      onClick={onClick}
    >
      {content}
    </Link>
  )
}

type LinkRow = { id?: string | null; link?: LinkData | null }

/** Renders an array of link rows (`linkArray` field). */
export const CMSLinkList: React.FC<{
  links?: LinkRow[] | null
  className?: string
  linkClassName?: string
}> = ({ links, className, linkClassName }) => {
  if (!links?.length) return null

  return (
    <div className={className ?? 'flex flex-row flex-wrap items-center gap-x-9 gap-y-3'}>
      {links.map((row, index) =>
        row.link ? <CMSLink key={row.id ?? index} {...row.link} className={linkClassName} /> : null,
      )}
    </div>
  )
}
