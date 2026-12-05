import React from 'react'

import { SectionTag } from '@/components/SectionTag'

import type { CertificationsProps } from './types'

/**
 * "Exclusivités européennes" on /a-propos: the distributed brands, two cards to
 * a row on cream.
 *
 * Server component.
 *
 * As in the entities band above, the rows are lopsided — but here they mirror,
 * narrow/wide then wide/narrow, so the pair reads as a woven block rather than
 * a grid. Rows past the second repeat the pattern, which matters because an
 * editor can add a fifth brand.
 */
const ROW_TEMPLATES = ['grid-cols-[579fr_759fr]', 'grid-cols-[782fr_555fr]']

/**
 * The green blocks on a card. Every card carries the same set — it is one
 * component in the design, not four arrangements.
 *
 * Three 29px squares sit low on the left as an L (the top-right quarter of the
 * 2×2 is left out), and a single 41px square straddles the top edge, half of it
 * cropped away by the card's `overflow-hidden` exactly as the design crops it.
 */
const DECOR = [
  { style: { left: 15, top: 191, width: 28.872, height: 28.466 }, tint: 'bg-success/10' },
  { style: { left: 15, top: 219.47, width: 28.872, height: 29.279 }, tint: 'bg-success/10' },
  { style: { left: 43.87, top: 219.47, width: 28.872, height: 29.279 }, tint: 'bg-success/10' },
  { style: { right: 46, top: -20, width: 41, height: 40 }, tint: 'bg-success/20' },
]

export const Certifications: React.FC<CertificationsProps> = ({
  badge,
  titleLines,
  lede,
  items,
  cta,
}) => {
  if (items.length === 0) return null

  const rows = Array.from({ length: Math.ceil(items.length / 2) }, (_, i) =>
    items.slice(i * 2, i * 2 + 2),
  )

  return (
    <section className="bg-cream px-gutter py-[clamp(56px,7vw,96px)] text-navy">
      <div>
        {badge && (
          <p className="mb-7">
            <SectionTag tone="light">{badge}</SectionTag>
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
          <p className="mt-[clamp(16px,1.7vw,24px)] max-w-[80ch] text-[15px] leading-[1.35] font-semibold">
            {lede}
          </p>
        )}

        <div className="mt-[clamp(28px,3.3vw,48px)] grid gap-[18px]">
          {rows.map((row, rowIndex) => (
            <div
              className={`grid gap-4 max-nav:grid-cols-1 ${
                ROW_TEMPLATES[rowIndex % ROW_TEMPLATES.length]
              }`}
              key={row.map((item) => item.brand).join('|')}
            >
              {row.map((item) => (
                <article
                  // The radius is on the card rather than the strip so
                  // `overflow-hidden` clips the strip and the decoration to the
                  // same corner.
                  className="relative flex min-h-[291px] flex-col overflow-hidden rounded-[4px] bg-paper shadow-[0_2px_2px_#e4eaf1]"
                  key={item.brand}
                >
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                    {DECOR.map((block, i) => (
                      <span className={`absolute ${block.tint}`} key={i} style={block.style} />
                    ))}
                  </div>

                  {/*
                    Heading, then the brand as a label, then the copy — the
                    order and type sizes of the design's first card, which
                    feedback asked the other three to follow. The label is the
                    same tight 10% wash as the project hashtags, without the #.
                  */}
                  <div className="relative flex flex-1 flex-col gap-4 p-6">
                    <div className="flex flex-col items-start gap-2">
                      <h3 className="font-serif text-[clamp(1.25rem,1.7vw,1.525rem)] leading-[1.4] font-bold text-[#1a1a1a]">
                        {item.heading}
                      </h3>

                      <span className="rounded-[4px] bg-success/10 px-4 py-1 text-[11px] leading-[16.8px] font-bold tracking-[1px] text-success">
                        {item.brand}
                      </span>
                    </div>

                    <p className="text-[16px] leading-[1.2] text-ink">{item.body}</p>
                  </div>

                  {item.certification && (
                    <p className="lattice relative mt-auto flex min-h-[58px] items-center gap-3 bg-success py-4 pr-5 pl-8 text-[20px] leading-[25.2px] font-medium text-white">
                      <MedalIcon />
                      {item.certification}
                    </p>
                  )}
                </article>
              ))}
            </div>
          ))}
        </div>

        {cta && (
          <p className="mt-[clamp(40px,4.5vw,64px)] flex justify-center">
            <a
              className="inline-flex h-11 items-center gap-2 rounded-md bg-ink px-5 text-[14px] font-semibold text-cream transition hover:-translate-y-0.5"
              href={cta.href}
            >
              {cta.label}
              <svg aria-hidden="true" width="12" height="12" viewBox="0 0 11 11">
                <path
                  d="M1.5 9.5L9.5 1.5M9.5 1.5H3.5M9.5 1.5V7.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </p>
        )}
      </div>
    </section>
  )
}

/** The design's trophy mark (svgrepo), 24px, filled rather than stroked. */
const MedalIcon: React.FC = () => (
  <svg
    aria-hidden="true"
    className="size-6 flex-none opacity-80"
    fill="none"
    height="24"
    viewBox="0 0 24 24"
    width="24"
  >
    <path
      d="M13.0005 17.475V19.9995H16.5V22.0005H7.5V19.9995H10.9995V17.4765C9.06638 17.2325 7.28874 16.2914 6.00013 14.8299C4.71152 13.3685 4.0005 11.487 4.0005 9.5385V1.9995H19.9995V9.54C19.9995 11.4885 19.2885 13.37 17.9999 14.8314C16.7113 16.2929 14.9336 17.234 13.0005 17.478V17.475ZM6 4.002V9.54C6 11.1313 6.63214 12.6574 7.75736 13.7826C8.88258 14.9079 10.4087 15.54 12 15.54C13.5913 15.54 15.1174 14.9079 16.2426 13.7826C17.3679 12.6574 18 11.1313 18 9.54V4.0005H6V4.002ZM1.0005 4.002H3V9.54C2.73717 9.54 2.47692 9.48818 2.23413 9.38751C1.99134 9.28684 1.77079 9.13929 1.58508 8.9533C1.39937 8.76731 1.25215 8.54653 1.15184 8.3036C1.05153 8.06066 1.00011 7.80033 1.0005 7.5375V4.0005V4.002ZM21 4.002H22.9995V7.539C22.9995 8.6445 22.104 9.54 21 9.54V4.0005V4.002Z"
      fill="currentColor"
    />
  </svg>
)
