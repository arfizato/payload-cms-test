import Image from 'next/image'
import React from 'react'

import { SectionTag } from '@/components/SectionTag'

import type { AboutStoryProps } from './types'

/**
 * "Notre histoire" — the two-column story block on /a-propos.
 *
 * Server component; nothing here is interactive.
 *
 * The desktop layout uses a 675/626 column split with a 48px gap.
 */
export const AboutStory: React.FC<AboutStoryProps> = ({ badge, titleLines, paragraphs, image }) => {
  if (titleLines.length === 0 && paragraphs.length === 0) return null

  return (
    <section className="bg-cream px-gutter py-[clamp(56px,7vw,96px)] text-navy max-nav:pr-4 max-nav:pl-[15px]">
      <div className="mx-auto grid max-w-[1349px] grid-cols-[675fr_626fr] items-start gap-12 max-nav:grid-cols-1 max-nav:gap-5">
        <div>
          {/* The rule spans the whole column; the copy inside it is inset 32px. */}
          <div className="border-b border-navy/20 pt-7 pb-[27px] max-nav:pt-0 max-nav:pb-[15px]">
            <div className="px-8 max-nav:px-0">
              {badge && (
                <p className="mb-2 flex">
                  <SectionTag tone="light" size="compact">
                    {badge}
                  </SectionTag>
                </p>
              )}

              {titleLines.length > 0 && (
                <h2 className="max-w-[477px] font-serif text-2xl leading-[35.2px] font-semibold tracking-[-0.32px] text-accent max-nav:pt-1 nav:text-[clamp(1.5rem,2.4vw,2rem)]">
                  {titleLines.map((line) => (
                    <span className="block" key={line}>
                      {line}
                    </span>
                  ))}
                </h2>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-[19px] px-8 pt-5 text-base leading-[19px] font-medium max-nav:pl-0 max-nav:tracking-[0.01px] nav:gap-[1.20833em] nav:text-[clamp(1.125rem,1.667vw,1.5rem)] nav:leading-[1.20833]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="relative aspect-[626/737] overflow-hidden rounded-[4px]">
          <Image
            className="object-cover"
            style={{ objectPosition: image.focalPoint ?? 'center' }}
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 626px"
            quality={82}
          />
          {/* The design darkens the photo by 20%, as the métiers carousel does. */}
          <div aria-hidden="true" className="absolute inset-0 bg-black/20" />
        </div>
      </div>
    </section>
  )
}
