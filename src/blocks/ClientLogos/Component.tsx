import Image from 'next/image'
import React from 'react'

import type { ClientLogosProps } from './types'

/**
 * How many times the logo set is repeated to build one loop segment.
 * The segment must be wider than the viewport or a gap appears mid-scroll,
 * which is why a handful of logos still needs repeating.
 */
const REPEAT = 3

const TONES = {
  light: { band: 'bg-cream', logo: 'opacity-80 grayscale nav:opacity-70' },
  dark: { band: 'bg-cream nav:bg-ink', logo: 'opacity-80 grayscale nav:opacity-100' },
} as const

const DARK_TREATMENTS = {
  brighten: 'nav:brightness-[2.75]',
  'light-background': 'nav:[filter:grayscale(1)_invert(1)_brightness(1.4)_contrast(1.35)]',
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
      className={`relative isolate overflow-hidden py-4 nav:py-[46px] ${TONES[tone].band}`}
      aria-label="Ils nous font confiance"
    >
      {tone === 'dark' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden nav:block"
        >
          <div className="absolute top-0 left-0 h-[23px] w-[122px] bg-cream/[0.064]" />
          <div className="absolute top-0 left-[32%] h-[29px] w-[81px] bg-cream/[0.08]" />
          <div className="absolute top-0 left-[61.6%] h-[23px] w-20 bg-cream/[0.048]" />
          <div className="absolute bottom-0 left-[2.86%] h-[18px] w-[81px] bg-cream/[0.064]" />
          <div className="absolute bottom-0 left-[15.2%] h-[38px] w-[81px] bg-cream/[0.064]" />
        </div>
      )}

      <div
        className={`marquee-track flex w-max items-center ${tone === 'dark' ? 'nav:mix-blend-screen' : ''}`}
        style={{ ['--marquee-duration' as string]: `${speedSeconds}s` }}
      >
        {track.map((logo, i) => {
          // The duplicates are decorative repeats of the same brands.
          const duplicate = i >= items.length
          const treatment =
            tone === 'dark' && logo.darkTreatment ? DARK_TREATMENTS[logo.darkTreatment] : ''

          const image = (
            <Image
              className={`marquee-item h-8 w-auto nav:h-12 ${TONES[tone].logo} ${treatment}`}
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
