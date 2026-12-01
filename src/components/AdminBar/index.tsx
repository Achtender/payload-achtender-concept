'use client'

import type { PayloadAdminBarProps, PayloadMeUser } from '@payloadcms/admin-bar'

import { PayloadAdminBar } from '@payloadcms/admin-bar'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

import { getClientSideURL } from '@/utilities/getURL'
import { cn } from '@/utilities/ui'

import './index.scss'

const Title: React.FC = () => <span>Dashboard</span>

/** Bar with edit and preview controls, only visible to logged-in editors. */
export const AdminBar: React.FC<{
  adminBarProps?: PayloadAdminBarProps
}> = ({ adminBarProps }) => {
  const [show, setShow] = useState(false)
  const router = useRouter()

  const onAuthChange = React.useCallback((user: PayloadMeUser) => {
    setShow(Boolean(user?.id))
  }, [])

  return (
    <div
      className={cn('admin-bar bg-black py-2 text-white', {
        block: show,
        hidden: !show,
      })}
    >
      <div className="wp-section py-0!">
        <div className="wp-row">
          <PayloadAdminBar
            {...adminBarProps}
            className="py-2 text-white"
            classNames={{
              controls: 'font-medium text-white',
              logo: 'text-white',
              user: 'text-white',
            }}
            cmsURL={getClientSideURL()}
            collectionSlug="pages"
            collectionLabels={{ plural: 'Seiten', singular: 'Seite' }}
            logo={<Title />}
            onAuthChange={onAuthChange}
            onPreviewExit={() => {
              fetch('/next/exit-preview/').then(() => {
                router.push('/')
                router.refresh()
              })
            }}
            style={{
              backgroundColor: 'transparent',
              padding: 0,
              position: 'relative',
              zIndex: 'unset',
            }}
          />
        </div>
      </div>
    </div>
  )
}
