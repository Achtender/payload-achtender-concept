import Link from 'next/link'
import React from 'react'

import { ArrowLink } from '@/components/ArrowLink'
import { resolveHref, type LinkData } from '@/utilities/resolveLink'

type CMSLinkProps = LinkData & {
  appearance?: 'arrow' | 'plain'
  ariaCurrent?: React.AriaAttributes['aria-current']
  children?: React.ReactNode
  className?: string
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
}

/** Renders a `link` field value from Payload. */
export const CMSLink: React.FC<CMSLinkProps> = ({
  appearance = 'arrow',
  ariaCurrent,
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
  // Files (e.g. PDFs) are not routes, so they skip the Next.js router.
  const isFile = link.type === 'file'

  if (appearance === 'arrow') {
    return (
      <ArrowLink
        href={href}
        newTab={newTab}
        className={className}
        ariaCurrent={ariaCurrent}
        nativeAnchor={isFile}
        onClick={onClick}
      >
        {content}
      </ArrowLink>
    )
  }

  if (isFile) {
    return (
      <a
        href={href}
        className={className}
        target={newTab ? '_blank' : undefined}
        rel={newTab ? 'noopener noreferrer' : undefined}
        onClick={onClick}
      >
        {content}
      </a>
    )
  }

  return (
    <Link
      href={href}
      className={className}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      aria-current={ariaCurrent}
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
