import React from 'react'

import { CallToActionBlock } from '@/blocks/CallToAction/Component'

/** The dark "Bereit für den nächsten Schritt?" band above the footer, with the texts from the company settings. */
export function FooterCta() {
  return (
    <CallToActionBlock
      blockType="callToAction"
      tone="dark"
      useDefaults
      showContact
      context={{ index: -1 }}
    />
  )
}
