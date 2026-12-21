import React from 'react'

import { SectionTag } from '@/components/SectionTag'

import { ValueIcon } from './icons'
import type { ValuesProps } from './types'

/**
 * "Nos valeurs" on /a-propos: a heading over a row of values, all on cream.
 *
 * Server component.
 *
 * Each value leads with a 20px line mark rather than a number. The design still
 * carries "01"–"04" in the file, but they are set in cream at 50% on a cream
 * band — invisible — so they are not rendered here.
 *
 * The columns are a fixed 275px with a 76px gutter, left-aligned under the
 * heading rather than centred as a block. The accent rules are 72px tall and
 * sit in the middle of the gutter, which is why they are pseudo-elements
 * offset into the gap rather than borders on the column itself.
 */
export const Values: React.FC<ValuesProps> = ({ badge, titleLines, items }) => {
  if (items.length === 0) return null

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

        <ul className="mt-[clamp(36px,4.4vw,64px)] grid list-none grid-cols-4 gap-x-[76px] p-0 max-nav:grid-cols-2 max-nav:gap-x-10 max-nav:gap-y-10 max-[560px]:grid-cols-1">
          {items.map((item) => (
            <li
              className="relative before:absolute before:top-1/2 before:-left-[38px] before:h-[72px] before:w-px before:-translate-y-1/2 before:bg-accent first:before:hidden max-nav:before:hidden"
              key={item.name}
            >
              <div className="flex items-center gap-2">
                <ValueIcon name={item.icon} />
                <h3 className="font-serif text-2xl leading-[29.843px] font-bold tracking-[-0.72px]">
                  {item.name}
                </h3>
              </div>

              <p className="mt-2 text-base leading-[20.517px] tracking-[-0.48px]">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
