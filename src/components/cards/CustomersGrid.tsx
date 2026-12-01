'use client'

import React, { useEffect, useState } from 'react'

import { Media } from '@/components/Media'
import type { Customer } from '@/payload-types'

type Props = {
  customers: Customer[]
  /** Shuffle after mounting (the server always renders the stored order). */
  shuffle?: boolean | null
}

function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Logo grid; name and location appear on hover and focus. */
export function CustomersGrid({ customers, shuffle }: Props) {
  const [items, setItems] = useState(customers)

  useEffect(() => {
    if (!shuffle) return
    // Random order is only applied in the browser, after hydration.
    const frame = requestAnimationFrame(() => setItems(shuffled(customers)))
    return () => cancelAnimationFrame(frame)
  }, [customers, shuffle])

  return (
    <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
      {items.map((customer) => {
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
          <li key={customer.id}>
            {customer.website ? (
              <a
                href={customer.website}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="group block focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {inner}
              </a>
            ) : (
              <div
                tabIndex={0}
                aria-label={label}
                className="group block focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                {inner}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
