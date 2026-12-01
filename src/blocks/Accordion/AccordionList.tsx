'use client'

import React from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export type AccordionListItem = {
  id: string
  title: string
  meta?: string | null
  content: React.ReactNode
}

export function AccordionList({
  items,
  openFirst,
}: {
  items: AccordionListItem[]
  openFirst?: boolean | null
}) {
  return (
    <Accordion
      type="multiple"
      defaultValue={openFirst && items[0] ? [items[0].id] : []}
      className="w-full border-y"
    >
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger className="min-h-20 py-5">
            <span className="flex flex-col gap-1">
              <span className="text-2xl font-bold leading-tight">{item.title}</span>
              {item.meta ? (
                <span className="text-base font-medium text-muted-foreground">{item.meta}</span>
              ) : null}
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col gap-y-4">{item.content}</div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
