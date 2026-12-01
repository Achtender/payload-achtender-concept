import React from 'react'

import type { Form } from '@/payload-types'
import { FormRenderer } from './FormRenderer'

/** Newsletter sign-up in the footer. */
export function NewsletterForm({ form }: { form: Form }) {
  return <FormRenderer form={form} appearance="compact" className="max-w-md" />
}
