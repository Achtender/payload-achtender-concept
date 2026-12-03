import type { Metadata } from 'next'
import Image from 'next/image'
import React from 'react'

import { ArrowIcon } from '@/components/ArrowLink'
import { PageBackground } from '@/components/brand/PageBackground'
import { cn } from '@/utilities/ui'

import BackdropGradient from '../../../../public/brand/backdrop-gradient.webp'

/*
 * Material study: paper as a surface that everything inside looks printed on.
 * Hardcoded on purpose, nothing here comes from the CMS. Served at /_material
 * (the folder is `%5Fmaterial` because `_folders` are private in the App Router).
 */

export const metadata: Metadata = {
  title: 'Material: Papier',
  robots: { index: false, follow: false },
}

function Specimen({
  index,
  title,
  note,
  children,
}: {
  index: string
  title: string
  note: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <section className="wp-section">
      <div className="wp-row">
        <div className="flex flex-col gap-2 border-t border-foreground pt-4 md:flex-row md:gap-6">
          <p className="wp-hint w-16 shrink-0 tabular-nums">{index}</p>
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="page-h3">{title}</h2>
            <p className="text-base text-muted-foreground">{note}</p>
          </div>
        </div>
      </div>
      {children ? <div className="wp-row">{children}</div> : null}
    </section>
  )
}

const Caption = ({ children }: { children: React.ReactNode }) => (
  <figcaption className="text-sm text-muted-foreground">{children}</figcaption>
)

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.85em]">{children}</code>
)

/** The same printed content everywhere, so surfaces can be compared directly. */
function PrintedSample({ className }: { className?: string }) {
  return (
    <div className={cn('flex aspect-[4/5] flex-col gap-5 p-6', className)}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={BackdropGradient}
          alt=""
          fill
          sizes="(min-width: 1100px) 25vw, (min-width: 800px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <p className="font-heading text-3xl font-black leading-[0.95]">Gut gedruckt.</p>
      <p className="text-sm">
        Schrift, Bilder und Linien liegen nicht auf dem Papier, sie sind Teil davon.
      </p>
      <p className="mt-auto flex items-center gap-2 border-t border-current pt-3 text-sm font-strong">
        <ArrowIcon /> Achtender, Schwäbisch Gmünd
      </p>
    </div>
  )
}

const grains = [
  { label: 'ohne paper', className: '' },
  { label: 'paper', className: 'paper' },
  { label: 'paper paper-on-light', className: 'paper paper-on-light' },
]

const comparisonTones = [
  { label: 'Creme', className: 'bg-tone-cream' },
  { label: 'Mint', className: 'bg-tone-mint' },
]

const tones = [
  { label: 'Creme', className: 'bg-tone-cream' },
  { label: 'Mint', className: 'bg-tone-mint' },
  { label: 'Gelb', className: 'bg-tone-yellow' },
]

const strengths = [
  { label: 'paper paper-soft', className: 'paper paper-soft' },
  { label: 'paper', className: 'paper' },
  { label: 'paper paper-on-light', className: 'paper paper-on-light' },
]

const notes = [
  {
    tone: 'bg-tone-cream paper-on-light',
    rotate: '-rotate-2',
    figure: '18',
    text: 'Jahre Markenarbeit aus Schwäbisch Gmünd.',
  },
  {
    tone: 'bg-tone-yellow',
    rotate: 'rotate-1',
    figure: '240+',
    text: 'Projekte von der Visitenkarte bis zur Kampagne.',
  },
  {
    tone: 'bg-tone-mint',
    rotate: '-rotate-1',
    figure: '1',
    text: 'Ansprechpartner, der Ihr Projekt von Anfang bis Ende begleitet.',
  },
]

export default function MaterialPage() {
  return (
    <>
      <section className="page-bg-header relative overflow-hidden">
        <PageBackground variant="header" />
        <div className="wp-section relative py-24!">
          <div className="wp-row">
            <h1 className="page-text-display">Papier</h1>
            <p className="page-lead max-w-3xl">
              Eine Fläche, auf der alles gedruckt aussieht: Schrift, Bilder und Linien.
            </p>
          </div>
        </div>
      </section>

      <Specimen
        index="01"
        title="Korn"
        note={
          <>
            Dasselbe SVG-Korn (<Code>feTurbulence</Code>) wie im Header: schwarze Punkte, nur die
            Deckkraft variiert, etwa 1,5 px groß (<Code>--paper-grain-size</Code>), mit{' '}
            <Code>overlay</Code> aufgelegt. Es zeigt sich auf Farbe (Bild, Mint), kaum auf Creme.
            Dort hilft <Code>paper-on-light</Code>.
          </>
        }
      >
        {comparisonTones.map((tone) => (
          <div key={tone.label} className="grid gap-6 sm:grid-cols-3">
            {grains.map((grain) => (
              <figure key={grain.label} className="flex flex-col gap-3">
                <PrintedSample className={cn(grain.className, tone.className)} />
                <Caption>
                  {tone.label} · {grain.label}
                </Caption>
              </figure>
            ))}
          </div>
        ))}
      </Specimen>

      <Specimen
        index="02"
        title="Töne"
        note="Bild und Schrift behalten ihre Farben, nur das Korn liegt darüber. Auf Creme ist es mit overlay kaum sichtbar, dafür gibt es paper-on-light."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tones.map((tone) => (
            <figure key={tone.label} className="flex flex-col gap-3">
              <PrintedSample className={cn('paper', tone.className)} />
              <Caption>{tone.label}</Caption>
            </figure>
          ))}
        </div>
      </Specimen>

      <Specimen
        index="02b"
        title="Bilder mit weißem Hintergrund"
        note={
          <>
            Ein Logo mit weißem Hintergrund steht als weißes Rechteck auf dem Papier. Mit{' '}
            <Code>data-print=&quot;absorb&quot;</Code> nimmt alles, was heller als das Papier ist,
            dessen Ton an. Dunklere Farben bleiben exakt erhalten. Für Logos und Strichbilder
            gedacht: Bei hellen, bunten Fotos verschieben sich die hellen Farben zum Papierton.
          </>
        }
      >
        <div className="grid gap-6 md:grid-cols-2">
          {[false, true].map((absorb) => (
            <figure key={String(absorb)} className="flex flex-col gap-3">
              <div className="paper flex flex-col gap-6 bg-tone-mint p-8">
                <div
                  className="flex aspect-[16/9] items-center justify-center bg-white p-10"
                  data-print={absorb ? 'absorb' : undefined}
                >
                  <Image
                    src="/brand/logo-black-web.png"
                    alt="achtender"
                    width={480}
                    height={96}
                    className="h-auto w-full max-w-80"
                  />
                </div>
                <p className="font-heading text-2xl font-bold">Logo auf Weiß</p>
              </div>
              <Caption>{absorb ? 'data-print="absorb"' : 'Standard'}</Caption>
            </figure>
          ))}
        </div>
      </Specimen>

      <Specimen
        index="03"
        title="Stärke"
        note="Für kleine Karten paper-soft. paper-on-light zeigt das Korn auch auf hellen Flächen."
      >
        <div className="grid gap-6 sm:grid-cols-3">
          {strengths.map((item) => (
            <figure key={item.label} className="flex flex-col gap-3">
              <PrintedSample className={cn('bg-tone-mint', item.className)} />
              <Caption>{item.label}</Caption>
            </figure>
          ))}
        </div>
      </Specimen>

      <Specimen
        index="04"
        title="Zitat"
        note="Gelb mit Korn. Schwarze Schrift bleibt wie im Header unberührt, overlay verändert reines Schwarz nicht."
      >
        <figure className="paper flex max-w-4xl flex-col gap-8 bg-tone-yellow p-8 md:p-14">
          <blockquote className="font-heading text-3xl font-medium italic leading-[1.25] text-balance md:text-[2.75rem]">
            „Sie haben nicht nur unser Logo verstanden, sondern auch, wofür wir morgens aufstehen.“
          </blockquote>
          <figcaption className="flex flex-col gap-1">
            <span className="font-strong">Andrea Muster</span>
            <span>Geschäftsführerin, Muster Holzbau</span>
          </figcaption>
        </figure>
      </Specimen>

      <Specimen
        index="05"
        title="Notizzettel"
        note="Leicht gedrehte Karten für Kennzahlen. Der Schatten hebt das Blatt an, das Korn macht es zu Papier."
      >
        <ul className="grid gap-10 py-4 md:grid-cols-3 md:gap-8">
          {notes.map((note) => (
            <li
              key={note.figure}
              className={cn(
                'paper paper-soft flex aspect-square max-w-sm flex-col justify-between p-8 transition-transform duration-300 ease-out hover:rotate-0',
                'shadow-[0_1px_2px_rgb(0_0_0/0.06),0_18px_30px_-18px_rgb(0_0_0/0.35)]',
                note.tone,
                note.rotate,
              )}
            >
              <span className="font-heading text-7xl font-black leading-none">{note.figure}</span>
              <p className="text-lg">{note.text}</p>
            </li>
          ))}
        </ul>
      </Specimen>

      <Specimen
        index="06"
        title="Bedienelemente"
        note={
          <>
            Oben liegt das Korn auch auf Feld und Button. Unten mit{' '}
            <Code>data-print=&quot;off&quot;</Code>: Die Elemente liegen glatt auf dem Papier, wie
            aufgelegt statt gedruckt.
          </>
        }
      >
        <div className="grid gap-6 md:grid-cols-2">
          {[false, true].map((optOut) => (
            <figure key={String(optOut)} className="flex flex-col gap-3">
              <div className="paper flex flex-col gap-6 bg-tone-mint p-8">
                <p className="font-heading text-2xl font-bold">Newsletter</p>
                <div
                  className="flex flex-col gap-3 sm:flex-row"
                  data-print={optOut ? 'off' : undefined}
                >
                  <input
                    type="email"
                    placeholder="E-Mail-Adresse"
                    aria-label="E-Mail-Adresse"
                    className="min-h-11 flex-1 rounded-[2px] border border-foreground/50 bg-white px-4 text-sm"
                  />
                  <button
                    type="button"
                    className="min-h-11 rounded bg-primary px-5 text-sm font-strong text-primary-foreground"
                  >
                    Anmelden
                  </button>
                </div>
              </div>
              <Caption>{optOut ? 'data-print="off"' : 'mit Korn'}</Caption>
            </figure>
          ))}
        </div>
      </Specimen>
    </>
  )
}
