import React from 'react'

import { PageBackground } from '@/components/brand/PageBackground'
import { FormRenderer } from '@/components/forms/FormRenderer'
import RichText from '@/components/RichText'
import type { FormBlock as FormBlockProps } from '@/payload-types'
import { cn } from '@/utilities/ui'
import type { BlockContext } from '../ui'

export function FormBlockComponent({
  form,
  heading,
  intro,
  appearance,
}: FormBlockProps & { context: BlockContext }) {
  if (!form || typeof form !== 'object') return null

  const isCard = appearance === 'card'

  return (
    <section className="wp-section">
      <div className="wp-row">
        <div
          className={cn(
            'relative overflow-hidden',
            isCard && 'page-bg-form-card px-6 py-12 md:px-12 md:py-16',
          )}
        >
          {isCard ? <PageBackground variant="form-card" /> : null}
          <div className="relative z-0 grid grid-cols-2 gap-8 md:grid-cols-12">
            {heading || intro ? (
              <div className="col-span-2 flex flex-col gap-4 md:col-span-4">
                {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
                <RichText data={intro} />
              </div>
            ) : null}
            <div
              className={cn(
                'col-span-2',
                heading || intro ? 'md:col-span-8' : 'md:col-span-10 lg:col-span-8',
              )}
            >
              <FormRenderer form={form} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
