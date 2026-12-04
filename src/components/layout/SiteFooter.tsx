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

  const addressLines = [
    settings.companyName,
    settings.street,
    [settings.postalCode, settings.city].filter(Boolean).join(' '),
  ].filter((line): line is string => Boolean(line))

  const phoneHref = settings.phone?.replace(/[^+\d]/g, '')

  return (
    <footer className="wp-footer mt-10 border-t border-t-foreground">
      <div className="wp-section pt-20! pb-0!">
        <div className="wp-row grid! grid-cols-1 gap-x-6 gap-y-16 lg:grid-cols-12">
          <BrandLogo appearance="narrow" />
        </div>
        <div className="wp-row grid! grid-cols-1 gap-x-6 gap-y-20 lg:grid-cols-12">
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-7 lg:col-span-5 xl:col-span-7">
            <div className="flex flex-col gap-10 xl:col-span-4">
              {addressLines.length ? (
                <div className="flex flex-col gap-3">
                  <h2 className="wp-hint sr-only">Kontakt</h2>
                  <address className="flex flex-col gap-10 text-base not-italic">
                    {/* <div className="flex flex-col gap-2">
                    {addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </div> */}

                    {(settings.phone || settings.email) && (
                      <div className="flex flex-col gap-2">
                        {settings.phone && phoneHref ? (
                          <a
                            href={`tel:${phoneHref}`}
                            className="inline-flex w-max items-center font-strong wp-link-button hover:text-primary"
                          >
                            {settings.phone}
                          </a>
                        ) : null}

                        {settings.email ? (
                          <a
                            href={`mailto:${settings.email}`}
                            className="inline-flex w-max items-center font-strong wp-link-button hover:text-primary"
                          >
                            {settings.email}
                          </a>
                        ) : null}
                      </div>
                    )}
                  </address>
                </div>
              ) : null}

              {footer.socialLinks?.length ? (
                <nav aria-label="Social Media">
                  <ul className="flex flex-row flex-wrap gap-x-6">
                    {footer.socialLinks.map((row, index) =>
                      row.link ? (
                        <li key={row.id ?? index}>
                          <CMSLink {...row.link} className="py-3 hover:text-primary" />
                        </li>
                      ) : null,
                    )}
                  </ul>
                </nav>
              ) : null}
            </div>

            {footer.footerNav?.length ? (
              <nav
                aria-labelledby="footer-nav-heading"
                className="flex flex-col gap-3 xl:col-span-3"
              >
                <h2 id="footer-nav-heading" className="wp-hint sr-only">
                  Navigation
                </h2>
                <ul className="flex flex-col">
                  {footer.footerNav.map((row, index) =>
                    row.link ? (
                      <li key={row.id ?? index} className="wp-link-button">
                        <CMSLink
                          {...row.link}
                          appearance="plain"
                          className="flex h-8 items-center hover:text-primary"
                        />
                      </li>
                    ) : null,
                  )}
                </ul>
              </nav>
            ) : null}
          </div>

          <div className="flex flex-col gap-12 lg:col-span-7 xl:col-span-5">
            <div className="grid gap-12">
              {newsletterForm ? (
                <section
                  aria-labelledby="footer-newsletter-heading"
                  className="flex flex-col gap-3 sm:col-span-2"
                >
                  <h2 id="footer-newsletter-heading" className="font-heading text-xl font-bold">
                    Newsletter
                  </h2>
                  <NewsletterForm form={newsletterForm} />
                </section>
              ) : null}
            </div>
          </div>
        </div>

        <div className="wp-row pb-6!">
          {/* <div className="flex flex-col gap-4 text-sm font-body md:flex-row md:flex-wrap md:items-center justify-end"> */}
          <div className="flex flex-col gap-4 text-sm font-body md:flex-row md:flex-wrap md:items-center justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <span className="flex flex-wrap items-center gap-x-2">
                © {new Date().getFullYear()}
                <Link href="/" className="inline-flex items-center hover:text-primary">
                  {settings.companyName}
                </Link>
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {footer.legalLinks?.length ? (
                <ul className="flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
                  {footer.legalLinks.map((row, index) =>
                    row.link ? (
                      <li key={row.id ?? index}>
                        <CMSLink
                          {...row.link}
                          appearance="plain"
                          className="flex items-center hover:text-primary"
                        />
                      </li>
                    ) : null,
                  )}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
