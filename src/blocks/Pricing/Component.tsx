import { Check, X } from 'lucide-react'
import React from 'react'

import { CMSLink } from '@/components/Link'
import RichText from '@/components/RichText'
import type { PricingBlock as PricingBlockProps } from '@/payload-types'
import { type BlockContext, Section } from '../ui'

type Plan = NonNullable<PricingBlockProps['plans']>[number]

function Price({ plan }: { plan: Plan }) {
  if (!plan.priceMonthly && !plan.priceYearly) return null
  return (
    <div className="flex flex-col items-start gap-2">
      {plan.priceMonthly ? (
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-heading font-extrabold leading-none text-primary">
            {plan.priceMonthly}
          </span>
          <span className="text-sm text-muted-foreground">/Monat</span>
        </div>
      ) : null}
      {plan.priceYearly ? (
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-heading font-extrabold leading-none text-primary">
            {plan.priceYearly}
          </span>
          <span className="text-sm text-muted-foreground">/Jahr</span>
        </div>
      ) : null}
    </div>
  )
}

function FeatureList({ items, kind }: { items: Plan['included']; kind: 'included' | 'excluded' }) {
  if (!items?.length) return <span className="text-sm text-muted-foreground">–</span>
  const Icon = kind === 'included' ? Check : X

  return (
    <ul className="grid gap-2">
      {items.map((item, index) => (
        <li key={item.id ?? index} className="flex gap-2">
          <Icon
            aria-hidden
            className={
              kind === 'included'
                ? 'mt-0.5 size-4 shrink-0'
                : 'mt-0.5 size-4 shrink-0 text-muted-foreground'
            }
          />
          <span className="text-sm leading-relaxed">{item.text}</span>
        </li>
      ))}
    </ul>
  )
}

/** Service packages: cards on small screens, a comparison table on large screens. */
export function PricingBlock({
  heading,
  plans,
  note,
}: PricingBlockProps & { context: BlockContext }) {
  if (!plans?.length) return null

  return (
    <Section>
      {heading ? (
        <div className="wp-row">
          <h2 className="page-h2-balance">{heading}</h2>
        </div>
      ) : null}

      <div className="wp-row">
        {/* Small screens: cards */}
        <div className="grid gap-6 border-b md:hidden">
          {plans.map((plan, index) => (
            <div key={plan.id ?? index} className="border-t py-6">
              <div className="grid gap-3">
                {plan.label ? (
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">
                    {plan.label}
                  </div>
                ) : null}
                <h3 className="text-2xl font-bold leading-tight">{plan.name}</h3>
                {plan.description ? (
                  <p className="text-base leading-relaxed">{plan.description}</p>
                ) : null}
                <Price plan={plan} />
              </div>
              <div className="mt-6 grid gap-5">
                <div className="grid gap-2">
                  <div className="text-sm font-strong">Enthalten</div>
                  <FeatureList items={plan.included} kind="included" />
                </div>
                {plan.excluded?.length ? (
                  <div className="grid gap-2">
                    <div className="text-sm font-strong">Nicht enthalten</div>
                    <FeatureList items={plan.excluded} kind="excluded" />
                  </div>
                ) : null}
                {plan.link ? <CMSLink {...plan.link} /> : null}
              </div>
            </div>
          ))}
        </div>

        {/* Large screens: table */}
        <div className="hidden w-full overflow-x-auto md:block">
          <table className="w-full min-w-[960px] border-collapse text-sm">
            <caption className="sr-only">{heading || 'Pakete im Vergleich'}</caption>
            <thead>
              <tr className="border-b">
                <th
                  scope="col"
                  className="w-36 p-4 pl-0 text-left align-top font-body text-muted-foreground"
                >
                  Paket
                </th>
                {plans.map((plan, index) => (
                  <th
                    key={plan.id ?? index}
                    scope="col"
                    className="p-4 text-left align-top font-body"
                  >
                    <div className="flex h-full flex-col gap-2">
                      <div className="font-heading text-2xl font-bold leading-tight">{plan.name}</div>
                      {plan.description ? (
                        <div className="text-base">{plan.description}</div>
                      ) : null}
                      <Price plan={plan} />
                      {plan.link ? (
                        <div className="mt-auto pt-3">
                          <CMSLink {...plan.link} />
                        </div>
                      ) : null}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.some((plan) => plan.excluded?.length) ? (
                <tr className="border-b">
                  <th
                    scope="row"
                    className="p-4 pl-0 text-left align-top font-body text-muted-foreground"
                  >
                    Nicht enthalten
                  </th>
                  {plans.map((plan, index) => (
                    <td key={plan.id ?? index} className="p-4 align-top">
                      <FeatureList items={plan.excluded} kind="excluded" />
                    </td>
                  ))}
                </tr>
              ) : null}
              <tr>
                <th
                  scope="row"
                  className="p-4 pl-0 text-left align-top font-body text-muted-foreground"
                >
                  Enthalten
                </th>
                {plans.map((plan, index) => (
                  <td key={plan.id ?? index} className="p-4 align-top">
                    <FeatureList items={plan.included} kind="included" />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {note ? <RichText data={note} className="mt-4 text-sm" /> : null}
      </div>
    </Section>
  )
}
