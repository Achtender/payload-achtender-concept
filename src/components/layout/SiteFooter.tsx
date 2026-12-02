import Link from 'next/link'
import React from 'react'

import { BrandLogo } from '@/components/brand/BrandLogo'
import { CMSLink } from '@/components/Link'
import { NewsletterForm } from '@/components/forms/NewsletterForm'
import { getGlobal } from '@/utilities/getGlobals'

export async function SiteFooter() {
  const [footer, settings] = await Promise.all([getGlobal('footer', 2), getGlobal('settings', 1)])

  const newsletterForm =
    footer.newsletterForm && typeof footer.newsletterForm === 'object'
      ? footer.newsletterForm
      : null

  return (
    <footer className="wp-footer mt-10 border-t border-t-foreground">
      <div className="wp-section py-20!">
        <div className="wp-row grid! grid-cols-1 gap-x-6 gap-y-20 lg:grid-cols-12">
          <div className="flex min-h-full flex-col gap-10 lg:col-span-5">
            <BrandLogo appearance="narrow" />

            {footer.socialLinks?.length ? (
              <ul className="flex flex-row flex-wrap gap-x-6" aria-label="Social Media">
                {footer.socialLinks.map((row, index) =>
                  row.link ? (
                    <li key={row.id ?? index}>
                      <CMSLink {...row.link} />
                    </li>
                  ) : null,
                )}
              </ul>
            ) : null}

            {newsletterForm ? (
              <div className="mt-10 flex flex-col">
                <NewsletterForm form={newsletterForm} />
              </div>
            ) : null}
          </div>

          <div className="flex min-h-full flex-col gap-10 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            {settings.email ? (
              <div>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-[2.125rem] font-bold leading-[1.2] hover:text-primary"
                >
                  {settings.email}
                </a>
              </div>
            ) : null}

            {footer.footerNav?.length ? (
              <nav aria-label="Navigation im Fußbereich">
                <ul className="flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
                  {footer.footerNav.map((row, index) =>
                    row.link ? (
                      <li key={row.id ?? index} className="wp-link-button">
                        <CMSLink {...row.link} appearance="plain" className="hover:text-primary" />
                      </li>
                    ) : null,
                  )}
                </ul>
              </nav>
            ) : null}

            <div className="mt-auto flex flex-row flex-wrap gap-6 text-sm font-medium">
              <span>
                © {new Date().getFullYear()}{' '}
                <Link href="/" className="hover:text-primary">
                  {settings.companyName}
                </Link>
              </span>
              {footer.legalLinks?.map((row, index) =>
                row.link ? (
                  <CMSLink
                    key={row.id ?? index}
                    {...row.link}
                    appearance="plain"
                    className="hover:text-primary"
                  />
                ) : null,
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
