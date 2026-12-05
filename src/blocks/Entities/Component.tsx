import React from 'react'

import { SectionTag } from '@/components/SectionTag'

import type { EntitiesProps } from './types'

/**
 * "L'écosystème du groupe" on /a-propos: four entity cards on an ink band.
 *
 * Server component.
 *
 * The rows are deliberately lopsided and mirrored — 687/655 then 547/799 — so
 * the cards are laid out two at a time rather than in one four-up grid. Rows
 * past the second repeat the first row's split.
 *
 * Each card carries its position as a large translucent numeral in the top
 * right, and a red wash angled differently per card so the four do not read as
 * a repeat. The angles are the design's; the base fill underneath them is the
 * same for all four.
 */
const ROW_TEMPLATES = ['grid-cols-[687fr_655fr]', 'grid-cols-[547fr_799fr]']

const BASE_FILL = 'linear-gradient(90deg, rgba(39,40,41,0.7) 0%, rgba(39,40,41,0.7) 100%)'

/** One wash per position, cycling. Angle and start stop are straight from the design. */
const WASHES = [
  'linear-gradient(150.69deg, rgba(169,30,35,0) 23.939%, rgba(169,30,35,0.3) 100%)',
  'linear-gradient(264.95deg, rgba(169,30,35,0) 63.761%, rgba(169,30,35,0.3) 100%)',
  'linear-gradient(87.65deg, rgba(169,30,35,0) 33.504%, rgba(169,30,35,0.3) 100%)',
  'linear-gradient(-30.15deg, rgba(169,30,35,0) 11.256%, rgba(169,30,35,0.3) 98.643%)',
]

/** The design outlines the second and third cards only. */
const OUTLINED = [false, true, true, false]

export const Entities: React.FC<EntitiesProps> = ({ badge, titleLines, lede, items }) => {
  if (items.length === 0) return null

  const rows = Array.from({ length: Math.ceil(items.length / 2) }, (_, i) =>
    items.slice(i * 2, i * 2 + 2),
  )

  return (
    <section className="lattice relative overflow-hidden bg-ink px-gutter py-[clamp(64px,10vw,144px)] text-cream">
      <div className="relative">
        {badge && (
          <p className="mb-7">
            <SectionTag tone="ink">{badge}</SectionTag>
          </p>
        )}

        {titleLines.length > 0 && (
          <h2 className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.2] font-bold">
            {titleLines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </h2>
        )}

        {lede && (
          <p className="mt-[clamp(20px,2.2vw,32px)] max-w-[100ch] text-[15px] leading-[1.5] font-semibold text-cream/90">
            {lede}
          </p>
        )}

        <div className="mt-[clamp(28px,3.3vw,48px)] grid gap-[14px]">
          {rows.map((row, rowIndex) => (
            <div
              className={`grid gap-[14px] max-nav:grid-cols-1 ${
                ROW_TEMPLATES[rowIndex % ROW_TEMPLATES.length]
              }`}
              key={row.map((item) => item.name).join('|')}
            >
              {row.map((item, columnIndex) => {
                const index = rowIndex * 2 + columnIndex

                return (
                  <article
                    className={`relative min-h-[199px] overflow-hidden p-5 ${
                      OUTLINED[index % OUTLINED.length]
                        ? 'border-[1.25px] border-accent/20'
                        : ''
                    }`}
                    key={item.name}
                    style={{
                      backgroundImage: `${WASHES[index % WASHES.length]}, ${BASE_FILL}`,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-5 right-5 text-[48px] leading-none font-bold text-white/25 tabular-nums"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="relative flex max-w-[551px] flex-col gap-4 pr-20">
                      <div className="flex flex-col gap-2">
                        <h3 className="font-serif text-[clamp(1.75rem,2.4vw,2.125rem)] leading-[1.2] font-bold text-white">
                          {item.name}
                        </h3>
                        <p className="text-[15px] leading-[19.2px] text-[#d9d9d9]/85">
                          {item.tagline}
                        </p>
                      </div>

                      <p className="text-[18px] leading-[19.2px] text-cream">{item.description}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
