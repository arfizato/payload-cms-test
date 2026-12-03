import Image from 'next/image'
import React from 'react'

import type { ClientLogosProps } from './types'

/**
 * How many times the logo set is repeated to build one loop segment.
 * The segment must be wider than the viewport or a gap appears mid-scroll,
 * which is why a handful of logos still needs repeating.
 */
const REPEAT = 3

/**
 * Logos are uploaded in their brand colours. On the desktop dark band `brightness-0`
 * flattens each one to black and `invert` turns that to white, so every brand
 * reads as one knocked-out set without anyone preparing white versions.
 */
const TONES = {
  light: { band: 'bg-cream', logo: 'opacity-80 grayscale nav:opacity-70' },
  dark: { band: 'bg-cream nav:bg-ink', logo: 'opacity-80 grayscale nav:brightness-0 nav:invert' },
} as const

export const ClientLogos: React.FC<ClientLogosProps> = ({
  items,
  speedSeconds = 60,
  tone = 'light',
}) => {
  if (items.length === 0) return null

  // One segment, then the same segment again. The animation translates exactly
  // -50%, so the second copy lands where the first began — no visible seam.
  const segment = Array.from({ length: REPEAT }, () => items).flat()
  const track = [...segment, ...segment]

  return (
    <section
      className={`marquee-mask overflow-hidden py-4 nav:py-[46px] ${TONES[tone].band}`}
      aria-label="Ils nous font confiance"
    >
      <div
        className="marquee-track flex w-max items-center"
        style={{ ['--marquee-duration' as string]: `${speedSeconds}s` }}
      >
        {track.map((logo, i) => {
          // The duplicates are decorative repeats of the same brands.
          const duplicate = i >= items.length

          const image = (
            <Image
              className={`marquee-item h-8 w-auto nav:h-12 ${TONES[tone].logo}`}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
            />
          )

          // A repeat must not be focusable, or tabbing walks the same brands
          // several times over.
          return logo.href && !duplicate ? (
            <a
              key={`${logo.src}-${i}`}
              href={logo.href}
              target="_blank"
              rel="noreferrer noopener"
              className="contents"
            >
              {image}
            </a>
          ) : (
            <span key={`${logo.src}-${i}`} className="contents" aria-hidden={duplicate}>
              {image}
            </span>
          )
        })}
      </div>
    </section>
  )
}
