import React from 'react'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { getGlobal } from '@/utilities/getGlobals'
import { SiteNavigation } from './SiteNavigation'
import { StickyHeader } from './StickyHeader'

export async function SiteHeader() {
  const header = await getGlobal('header', 1)

  return (
    <StickyHeader>
      <div className="wp-section py-0!">
        <div className="wp-row h-20 flex-row! items-center justify-between">
          <BrandLogo />
          <SiteNavigation mainNav={header.mainNav} menuNav={header.menuNav} cta={header.cta} />
        </div>
      </div>
    </StickyHeader>
  )
}
