'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useEffect, useState, useSyncExternalStore } from 'react'

import { adminBarStore } from './store'

const labels = {
  pages: { singular: 'Seite', create: 'Neue Seite' },
  posts: { singular: 'Beitrag', create: 'Neuer Beitrag' },
  projects: { singular: 'Projekt', create: 'Neues Projekt' },
  categories: { singular: 'Kategorie', create: 'Neue Kategorie' },
} as const

type User = { id: number | string; email: string; name?: string | null }

const linkClassName = 'whitespace-nowrap text-white/90 hover:text-white hover:underline'

/**
 * Bar with links to the admin panel, only visible to logged-in editors.
 * Replaces @payloadcms/admin-bar, whose labels are English only.
 */
export function AdminBar({ preview }: { preview?: boolean }) {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const document = useSyncExternalStore(adminBarStore.subscribe, adminBarStore.get, () => null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/users/me/', { credentials: 'include', signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { user?: User | null } | null) => setUser(data?.user ?? null))
      .catch(() => null)
    return () => controller.abort()
  }, [])

  if (!user) return null

  const collection = document?.collection ?? 'pages'
  const label = labels[collection]

  const exitPreview = async () => {
    await fetch('/next/exit-preview/')
    router.refresh()
  }

  return (
    <>
      {/* Spacer, so the fixed bar does not cover the end of the footer. */}
      <div aria-hidden className="h-9 max-sm:hidden" />
      <div
        role="region"
        aria-label="Redaktion"
        className="fixed inset-x-0 bottom-0 z-40 flex h-9 items-center border-t border-white/15 bg-black/90 text-sm text-white backdrop-blur max-sm:hidden"
      >
        <div className="wp-section py-0!">
          <div className="wp-row flex-row! items-center gap-4!">
            <Link
              prefetch={false}
              href="/admin/"
              className="font-semibold whitespace-nowrap hover:underline"
            >
              Dashboard
            </Link>
            <Link
              prefetch={false}
              href={`/admin/collections/users/${user.id}/`}
              className="truncate text-white/70 hover:text-white"
            >
              {user.name || user.email}
            </Link>
            <div className="ml-auto flex items-center gap-4">
              {document ? (
                <Link
                  prefetch={false}
                  href={`/admin/collections/${document.collection}/${document.id}/`}
                  className={linkClassName}
                >
                  {label.singular} bearbeiten
                </Link>
              ) : null}
              <Link
                prefetch={false}
                href={`/admin/collections/${collection}/create/`}
                className={linkClassName}
              >
                {label.create}
              </Link>
              {preview ? (
                <button type="button" onClick={exitPreview} className={linkClassName}>
                  Vorschau beenden
                </button>
              ) : null}
              <Link prefetch={false} href="/admin/logout/" className={linkClassName}>
                Abmelden
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
