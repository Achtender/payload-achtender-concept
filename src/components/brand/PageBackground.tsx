import Image, { StaticImageData } from 'next/image'
import { cn } from '@/utilities/ui'

import BackdropGradient from '../../../public/brand/backdrop-gradient.webp'
import BackdropFormTexture from '../../../public/brand/backdrop-form-texture.webp'

const BACKDROP_TEXTURE_DATA_URL =
  'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAAGNbWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAsaWxvYwAAAABEAAACAAEAAAABAAAFUQAAADkAAgAAAAEAAAG1AAADnAAAAEJpaW5mAAAAAAACAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAAAaaW5mZQIAAAAAAgAAYXYwMUFscGhhAAAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAAAw2lwcnAAAACdaXBjbwAAABRpc3BlAAAAAAAAAFAAAABQAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAOcGl4aQAAAAABCAAAAAxhdjFDgQAcAAAAADhhdXhDAAAAAHVybjptcGVnOm1wZWdCOmNpY3A6c3lzdGVtczphdXhpbGlhcnk6YWxwaGEAAAAAHmlwbWEAAAAAAAAAAgABBAECgwQAAgQBBYYHAAAD3W1kYXQSAAoGGBmnz2FQMo8HExAmmFDYEwsgO/AjBoAGTHR+atT38T8xEs29xHuOiHYgLtIMoFjIyJfWr4Vk7Q0h2lm3PVGx1jpilAEbKLGYLaa/Msbpc+Df0SKpy0U9KIM/BPR2A3iYgPDRpyDHUj1TDeJG3faJf/t1dQ+NPJu4lYrNKi0Kutozoaq2MwhHdC3v98J5jYx2Z7U4TwaUhJ3SutP6aV41L/88QzIf5ZKw3zexjxEYI2BG6c5leAfQoJo/X41eJ9KLD2dQBBkYCQLj8A1HNo0mn3IPH993yvlD6grtEnp03GTShbO1L4qPlK9my0naZVoPMES/7kpEXgVql2cSuePMwIbOb/32kGZTTrI7FqD3e7C3BFraTecJJthrUuUxqcG34gjsKaTDRguPDLFB2swNTJOXFlQq681wwcuwz1qoRj3CuhY7f8RczNtgHMrd7dOJi4/1w18H8r/FoaR5xbwiE3vdGqxJX+KqLjnWq8vJ4g+yZhvdBo5LaoFQhPsTqr+r0fPn+TIFr3WjYKGKuh4zD9EevLoO3huV5iojimRrE5ZmWdsnUAadMMdaqdro4njQQrwAWSjzObL/UdfXG0eYA3Mn6TTS98buo3wTsdSKzW+VF8coTQ453Nj+QdMS9sko5rzBOETWSwzZmn1SpWjiDlYeYvl+UD26Ghgfk9Jdrv7FpO9341dzo/Jz85z3B6nRFxrC22P3O3MrQZQ6mASYQ5Hh49q59RHz2AL7BzzonAUMBGuYt+5YzwWRJGpSaaZGUAFiYsCTqreca2Qy7bNZ5MQKa44guY7xLvGFZWMEh7aANjKDIRsQHOFP7fzonMgeXXxy9TlIf/+1bxIC3Th9Dw4I51vMzZ4UWPDqQazvYosHWgKiOdPjsRGd8EQLCRqwDdAQSW+LTURRlcIePHWMLhDm/bSBvsk+5gKdT40kPu4RnzvFVkw6/JsA27tPflFZis7zAQlbyO2iIVJEw+MrKaWbsMVTU4305oDBslZDKM81SYkx42rb3FXqH0J7T8SOaiPsFihf9Bw73E+nI51eRzgeE8X8+G/7w7pbIji+GcPgkgyZ5KqzD7vixWcsrlQEeuhBRjYjfD0zGf+3Mcq9WceL2QN0snYsCWvFBzTT6hPjh+shZRNDoHy0NVM+2NDIuZp6aoRKfCSrfVp2bDg731MYwvlX2NyM1e66JYNnYAdNjJmga220uSBGv62Bl0epypibYL5FOa8SAAoJGBmnz2CBAQNCMioTEAmmmmFA3SynzWogHaNf/oMMZrqWg1XO534T66hVmgIy/WG0mGLPokY='

type PageBackgroundVariant = 'header' | 'form-card' | 'call-to-action'

type PageBackgroundProps = {
  variant: PageBackgroundVariant
  className?: string
}

const VARIANTS: Record<
  PageBackgroundVariant,
  {
    image: StaticImageData
    style?: Record<string, string>
    fill?: boolean
  }
> = {
  header: {
    image: BackdropGradient,
    fill: true,
    style: {
      objectFit: 'contain',
      objectPosition: '68% 0%',
    },
  },
  'call-to-action': {
    image: BackdropGradient,
    style: {
      objectFit: 'contain',
      position: `absolute`,
      top: '-100px',
      right: '0%',
      height: '600px',
      width: '600px',
    },
  },
  'form-card': {
    image: BackdropFormTexture,
    fill: true,
    style: {
      objectFit: 'cover',
      objectPosition: 'right center',
    },
  },
}

export function PageBackground({ variant, className }: PageBackgroundProps) {
  const config = VARIANTS[variant]
  const isCritical = variant === 'header' || variant === 'form-card'

  const sizes = config.fill ? '100vw' : '(max-width: 768px) 100vw, 600px'

  return (
    <div
      aria-hidden={true}
      inert={true}
      className={cn(
        'pointer-events-none absolute inset-0 flex flex-col items-center overflow-hidden',
        className,
      )}
    >
      {config.fill ? (
        <Image
          src={config.image} // important: pass the imported image object, not `.src`
          alt=""
          fill
          preload={isCritical}
          fetchPriority={isCritical ? 'high' : 'auto'}
          quality={50}
          sizes={sizes}
          style={config.style}
        />
      ) : (
        <div className="wp-row h-full">
          <div className="relative h-full">
            <Image
              src={config.image} // important: pass the imported image object, not `.src`
              alt=""
              preload={isCritical}
              fetchPriority={isCritical ? 'high' : 'auto'}
              quality={50}
              sizes={sizes}
              style={config.style}
            />
          </div>
        </div>
      )}
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          backgroundImage: `url('${BACKDROP_TEXTURE_DATA_URL}')`,
          backgroundRepeat: 'repeat',
          opacity: 1,
        }}
      />
    </div>
  )
}
