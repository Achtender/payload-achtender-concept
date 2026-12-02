'use client'

import * as Dialog from '@radix-ui/react-dialog'
import { usePathname } from 'next/navigation'
import React, { useState } from 'react'

import { CMSLink } from '@/components/Link'
import type { LinkData } from '@/utilities/resolveLink'
import { cn } from '@/utilities/ui'

type NavRow = { id?: string | null; link?: LinkData | null }

type Props = {
  mainNav?: NavRow[] | null
  menuNav?: NavRow[] | null
  cta?: LinkData | null
}

const roundButton =
  'inline-flex size-11 items-center justify-center rounded-full border border-black bg-white/0 transition-colors hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black'

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-6 w-6">
      <span
        className={cn(
          'absolute left-0 right-0 top-3 h-0.5 origin-center bg-current transition-all duration-200 ease-in-out',
          open ? 'translate-y-0 rotate-45' : '-translate-y-1 rotate-0',
        )}
      />
      <span
        className={cn(
          'absolute left-0 right-0 top-3 h-0.5 origin-center bg-current transition-all duration-200 ease-in-out',
          open ? 'translate-y-0 -rotate-45' : 'translate-y-0.5 rotate-0',
        )}
      />
    </span>
  )
}

export function SiteNavigation({ mainNav, menuNav, cta }: Props) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const [lastPathname, setLastPathname] = useState(pathname)

  // Close the menu after navigating (e.g. browser back while it is open).
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setOpen(false)
  }

  const close = () => setOpen(false)

  return (
    <nav aria-label="Hauptnavigation" className="flex flex-row items-center gap-6">
      {mainNav?.length ? (
        <ul className="hidden flex-row gap-6 lg:flex">
          {mainNav.map((row, index) =>
            row.link ? (
              <li key={row.id ?? index} className="wp-link-button">
                <CMSLink {...row.link} appearance="plain" className="hover:text-primary" />
              </li>
            ) : null,
          )}
        </ul>
      ) : null}

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger className={roundButton}>
          <MenuIcon open={open} />
          <span className="sr-only">Menü öffnen</span>
        </Dialog.Trigger>

        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/10 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center outline-none"
          >
            <div className="wp-row items-end pt-[10px]">
              <div className="pointer-events-auto -mr-2 w-60 max-w-[calc(100vw-20px)] bg-white pr-2 pt-2 rounded-xl shadow-sm">
                <Dialog.Title className="sr-only">Menü</Dialog.Title>
                <div className="flex flex-row justify-end">
                  <Dialog.Close className={roundButton}>
                    <MenuIcon open={open} />
                    <span className="sr-only">Menü schließen</span>
                  </Dialog.Close>
                </div>

                <div className="animate-nav-fade-in-up flex w-full flex-col gap-6 pb-6 pl-8">
                  {mainNav?.length ? (
                    <ul className="flex flex-col gap-1 lg:hidden">
                      {mainNav.map((row, index) =>
                        row.link ? (
                          <li key={row.id ?? index} className="wp-nav-item min-h-8">
                            <CMSLink
                              {...row.link}
                              appearance="plain"
                              className="hover:text-primary"
                              onClick={close}
                            />
                          </li>
                        ) : null,
                      )}
                    </ul>
                  ) : null}

                  {menuNav?.length ? (
                    <ul className="flex flex-col gap-0">
                      {menuNav.map((row, index) =>
                        row.link ? (
                          <li key={row.id ?? index} className="wp-nav-item min-h-8">
                            <CMSLink
                              {...row.link}
                              appearance="plain"
                              className="hover:text-primary"
                              onClick={close}
                            />
                          </li>
                        ) : null,
                      )}
                    </ul>
                  ) : null}

                  {cta ? <CMSLink {...cta} onClick={close} /> : null}
                </div>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </nav>
  )
}
