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
      className="w-full border-t border-foreground"
    >
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id} className="border-foreground last:border-b">
          <AccordionTrigger className="min-h-21 py-6">
            <span className="flex flex-col gap-1">
              <span className="page-h3">{item.title}</span>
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
