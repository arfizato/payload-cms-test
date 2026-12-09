import React from 'react'

import { SectionSquares } from '@/components/SectionSquares'

import { PhotoCarousel } from './PhotoCarousel'
import type { MetiersProps } from './types'

// The approved desktop rows have different text and photo widths.
const desktopRows = [
  {
    columns: 'lg:grid-cols-[minmax(0,511fr)_minmax(0,798fr)]',
    copyWidth: 'lg:max-w-[511px]',
    photoRatio: '798 / 670',
  },
  { columns: 'lg:grid-cols-2', copyWidth: 'lg:max-w-[651.5px]', photoRatio: '651.5 / 754' },
  {
    columns: 'lg:grid-cols-[minmax(0,546fr)_minmax(0,771fr)]',
    copyWidth: 'lg:max-w-[546px]',
    photoRatio: '771 / 754',
  },
  {
    columns: 'lg:grid-cols-[minmax(0,714fr)_minmax(0,571fr)]',
    copyWidth: 'lg:max-w-[571px]',
    photoRatio: '714 / 670',
  },
  {
    columns: 'lg:grid-cols-[minmax(0,543fr)_minmax(0,775fr)]',
    copyWidth: 'lg:max-w-[543px]',
    photoRatio: '775 / 754',
  },
]

const ArrowUpRight: React.FC = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    aria-hidden="true"
    className="flex-none translate-y-[2px]"
  >
    <path
      d="M11 21L21 11M21 11h-8M21 11v8"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

/**
 * "Nos métiers" in full — one row per service, sides alternating.
 *
 * Server component. Only the photo carousel in each row hydrates, so the copy,
 * the numbering and every image are static HTML.
 *
 * The number is derived from position rather than stored, so it always matches
 * what the reader sees. Reordering the collection renumbers the page; nobody has
 * to remember to renumber anything by hand.
 */
export const Metiers: React.FC<MetiersProps> = ({ items }) => {
  if (items.length === 0) return null

  return (
    <section
      id="metiers"
      className="relative isolate bg-cream px-gutter py-14 text-ink max-lg:pr-4 max-lg:pl-[15px] lg:py-20"
      aria-label="Nos métiers"
    >
      <SectionSquares section="metiers" />
      <SectionSquares section="metiers" placement="top-[58.83%] -left-[836px] hidden lg:block" />
      <SectionSquares section="metiers" placement="top-[87.69%] left-10 hidden lg:block" />

      <div className="flex flex-col gap-8 lg:gap-[clamp(64px,9vw,128px)]">
        {items.map((metier, i) => {
          // Rows 1, 3, 5 put the copy first; the rest lead with the photo. On
          // narrow screens the grid collapses and the copy always comes first,
          // which is why the order utilities are lg-only.
          const copyFirst = i % 2 === 0
          const desktopRow = desktopRows[i]
          const columns =
            desktopRow?.columns ??
            (copyFirst
              ? 'lg:grid-cols-[minmax(0,39fr)_minmax(0,61fr)]'
              : 'lg:grid-cols-[minmax(0,61fr)_minmax(0,39fr)]')

          return (
            <article
              // The homepage links straight to this row. The navbar is not
              // fixed, so the margin is only breathing room above the number.
              id={metier.anchor}
              className={`grid scroll-mt-8 items-start gap-5 lg:gap-10 ${columns}`}
              key={metier.title}
            >
              <div
                className={`${copyFirst ? 'lg:order-1' : 'lg:order-2'} ${desktopRow?.copyWidth ?? ''}`}
              >
                <div className="border-b border-navy/20 px-8 pt-[9px] pb-2 lg:pt-8 lg:pb-[34px]">
                  <span className="block text-xs leading-4 font-medium tracking-[0.24px] text-accent/60">
                    {String(i + 1).padStart(2, '0')}/
                  </span>

                  <h2 className="mt-2 text-2xl leading-[35.2px] font-semibold tracking-[-0.32px] text-accent lg:mt-px lg:text-[32px]">
                    {metier.href ? (
                      <a
                        className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
                        href={metier.href}
                      >
                        {metier.title}
                        <ArrowUpRight />
                      </a>
                    ) : (
                      metier.title
                    )}
                  </h2>
                </div>

                {metier.description && (
                  <p className="mt-5 pl-8 text-base leading-[19px] font-medium text-navy lg:px-8 lg:text-2xl lg:leading-[29px]">
                    {metier.description}
                  </p>
                )}
              </div>

              <div className={copyFirst ? 'lg:order-2' : 'lg:order-1'}>
                {/* Only the first row is above the fold on this page. */}
                <PhotoCarousel
                  photos={metier.photos}
                  desktopAspectRatio={desktopRow?.photoRatio}
                  priority={i === 0}
                />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
