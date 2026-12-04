'use client'

import Image from 'next/image'
import React, { useRef, useState } from 'react'

import { SectionSquares } from '@/components/SectionSquares'
import { SectionTag } from '@/components/SectionTag'

import type { Expertise, ExpertisesProps } from './types'

/*
 * Sizes below are taken from the Figma spec, expressed as clamps anchored to a
 * 1440px frame — at that width they resolve to the spec values exactly
 * (title 32px, description 24px, row 119px) and scale either side of it.
 */

const Arrow: React.FC<{ up: boolean }> = ({ up }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className={`flex-none transition-transform duration-300 ${up ? '' : 'rotate-180'}`}
  >
    <path
      d="M12 19V5M12 5l-6 6M12 5l6 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const Corner: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="flex-none -scale-x-100"
  >
    <path
      d="M4 4v5a4 4 0 004 4h12M15 9l5 4-5 4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const ExpertiseMedia: React.FC<{
  item: Expertise
  className: string
  children?: React.ReactNode
}> = ({ item, className, children }) => (
  <div className={`relative overflow-hidden rounded-[4px] bg-ink/5 ${className}`}>
    <Image
      className="object-cover motion-safe:animate-[fade_400ms_ease-out]"
      src={item.image.src}
      alt={item.image.alt}
      fill
      sizes="(width < 900px) 100vw, 47vw"
      quality={82}
    />

    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent nav:hidden"
    />
    <div className="absolute inset-x-0 bottom-3 flex flex-col items-center gap-2 px-[clamp(16px,8.4vw,32px)] nav:bottom-[clamp(16px,2.4vw,34px)] nav:flex-row nav:flex-wrap nav:justify-between nav:gap-4 nav:px-[clamp(16px,2.4vw,27px)]">
      {item.image.caption && (
        <p className="text-center text-[18px] leading-[1.21] font-bold text-[#e5e5e5] nav:text-left lg:text-[24px]">
          {item.image.caption}
        </p>
      )}
      {item.link && (
        <a
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-cream px-5 text-center text-base font-semibold text-ink transition hover:-translate-y-0.5 nav:ml-auto nav:w-auto nav:text-sm lg:text-base"
          href={item.link.href}
        >
          <Corner />
          {item.link.label}
        </a>
      )}
      {children}
    </div>
  </div>
)

export const Expertises: React.FC<ExpertisesProps> = ({ badge, headingLines, items }) => {
  const [active, setActive] = useState(0)
  const headings = useRef<(HTMLButtonElement | null)[]>([])

  if (items.length === 0) return null

  const activeIndex = items[active] ? active : 0
  const current = items[activeIndex]

  const dots = (insidePanel: boolean) => (
    <div className={`flex items-center ${insidePanel ? 'justify-center' : 'gap-[10px]'}`}>
      {items.map((item, i) => (
        <button
          type="button"
          key={item.title}
          onClick={() => {
            setActive(i)
            if (insidePanel && i !== activeIndex) {
              requestAnimationFrame(() => headings.current[i]?.focus())
            }
          }}
          aria-label={item.title}
          aria-current={i === activeIndex}
          className={`grid place-items-center rounded-full transition-opacity ${insidePanel ? 'size-6 text-white' : 'size-1.5 text-accent'} ${i === activeIndex ? 'opacity-100' : 'opacity-55 hover:opacity-85'}`}
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        </button>
      ))}
    </div>
  )

  return (
    <section
      id="expertises"
      className="relative isolate bg-cream px-gutter py-[clamp(56px,7vw,96px)] text-ink max-nav:px-[15px] max-nav:py-[50px]"
    >
      <SectionSquares section="expertises" />

      {badge && (
        <p className="mb-2 flex max-nav:mb-4">
          <SectionTag tone="light" size="large">
            {badge}
          </SectionTag>
        </p>
      )}

      <h2 className="mb-[clamp(32px,4vw,64px)] text-[clamp(1.9rem,3.4vw,3.2rem)] leading-[1.1] font-bold max-nav:mb-5 max-nav:text-[clamp(1.9rem,9vw,2.25rem)] max-nav:leading-[1.2]">
        {headingLines.map((line) => (
          <span className="block max-nav:inline" key={line}>
            {line}{' '}
          </span>
        ))}
      </h2>

      {/* 618 : 669 columns with a 66px gap, per the spec. */}
      <div className="grid items-stretch gap-[clamp(28px,4.6vw,66px)] nav:grid-cols-[618fr_669fr]">
        {/* Accordion — the list drives which photograph is shown. */}
        <div className="flex flex-col gap-5">
          {items.map((item, i) => {
            const open = i === activeIndex

            return (
              <div key={item.title}>
                <h3>
                  <button
                    ref={(element) => {
                      headings.current[i] = element
                    }}
                    type="button"
                    aria-expanded={open}
                    aria-controls={`expertise-panel-${i}`}
                    onClick={() => setActive(i)}
                    className={`flex w-full items-center justify-between gap-4 border-b border-ink/20 py-[clamp(16px,2.2vw,32px)] pl-[clamp(16px,2.2vw,32px)] text-left transition-colors max-nav:pl-0 ${
                      open ? 'text-accent' : 'text-ink hover:text-accent/70'
                    }`}
                  >
                    <span>
                      <span className="mb-2 block font-sans text-[12px] leading-[14px] font-medium tracking-[0.24px] uppercase opacity-60">
                        {String(i + 1).padStart(2, '0')}/
                      </span>
                      <span className="block font-serif text-[24px] leading-[1.1] font-semibold tracking-[-0.32px] lg:text-[32px] lg:leading-[35.2px]">
                        {item.title}
                      </span>
                    </span>
                    <Arrow up={open} />
                  </button>
                </h3>

                {/* Grid-rows trick: animates open/closed without a fixed height. */}
                <div
                  id={`expertise-panel-${i}`}
                  inert={!open}
                  className={`grid nav:motion-safe:transition-all nav:motion-safe:duration-300 nav:motion-safe:ease-out ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col gap-4 px-[clamp(16px,2.2vw,32px)] pt-5 max-nav:px-0">
                      {item.description && (
                        <p className="max-w-[618px] text-[18px] leading-[1.21] font-medium tracking-normal text-ink max-nav:text-[clamp(1.25rem,6vw,1.5rem)] lg:text-[24px]">
                          {item.description}
                        </p>
                      )}
                      {item.link && (
                        <a
                          className="inline-flex items-center gap-2 text-[15px] font-medium text-muted uppercase transition-colors hover:text-accent lg:text-[20px]"
                          href={item.link.href}
                        >
                          <Corner />
                          {item.link.label}
                        </a>
                      )}
                      {open && (
                        <ExpertiseMedia
                          item={current}
                          className="aspect-[372/480] max-h-[560px] w-full nav:hidden"
                        >
                          {dots(true)}
                        </ExpertiseMedia>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Carousel — driven entirely by the accordion selection. */}
        {/* items-center leaves the card's width auto, so aspect-ratio derives it
            from the height flex-1 hands down — the card ends level with the last
            accordion row and stays portrait at any viewport width. */}
        <div className="hidden h-full flex-col items-center gap-4 nav:flex">
          <ExpertiseMedia
            key={current.image.src + activeIndex}
            item={current}
            className="aspect-[669/764] max-w-full min-h-0 flex-1"
          />
          {dots(false)}
        </div>
      </div>
    </section>
  )
}
