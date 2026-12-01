'use client'

import { useEffect } from 'react'

import { type AdminBarDocument as Document, adminBarStore } from './store'

/** Tells the admin bar which document the current page shows. Renders nothing. */
export function AdminBarDocument({ collection, id }: NonNullable<Document>) {
  useEffect(() => {
    adminBarStore.set({ collection, id })
    return () => adminBarStore.set(null)
  }, [collection, id])

  return null
}
