'use client'

/** The document shown on the current page, so the admin bar can link to it. */
export type AdminBarDocument = {
  collection: 'pages' | 'posts' | 'projects' | 'categories'
  id: number | string
} | null

let current: AdminBarDocument = null
const listeners = new Set<() => void>()

export const adminBarStore = {
  get: () => current,
  set: (document: AdminBarDocument) => {
    current = document
    listeners.forEach((listener) => listener())
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
