import React from 'react'

import { Media } from '@/components/Media'
import type { Customer } from '@/payload-types'

const focusRing =
  'group block focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50'

/** Customer logo; name and location appear on hover and focus. */
export function CustomerTile({ customer }: { customer: Customer }) {
  const label = customer.location ? `${customer.name}, ${customer.location}` : customer.name

  const inner = (
    <div className="relative aspect-video w-full overflow-hidden">
      <Media
        resource={customer.logo}
        alt={customer.name}
        imgClassName="aspect-video w-full object-contain"
        size="(min-width: 1280px) 300px, (min-width: 960px) 25vw, 50vw"
        quality={50}
      />
      <div className="absolute inset-0 flex flex-col bg-black p-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="text-base font-bold leading-tight text-white">{customer.name}</span>
        {customer.location ? (
          <span className="mt-1 text-base leading-tight text-white">{customer.location}</span>
        ) : null}
      </div>
    </div>
  )

  return (
    <li>
      {customer.website ? (
        <a
          href={customer.website}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className={focusRing}
        >
          {inner}
        </a>
      ) : (
        <div tabIndex={0} aria-label={label} className={focusRing}>
          {inner}
        </div>
      )}
    </li>
  )
}
