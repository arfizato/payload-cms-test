import React from 'react'

import type { FounderQuoteProps } from './types'

/** The founder's quote on /a-propos, with the signature attached below it. */
export const FounderQuote: React.FC<FounderQuoteProps> = ({ quote, author }) => {
  if (!quote) return null

  return (
    <section className="lattice lattice--founder relative overflow-hidden bg-[#141415] pt-[89px] pr-[18px] pb-[89px] pl-[17px] nav:px-gutter nav:py-[clamp(112px,12.66vw,182.33px)]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-[74px] left-32 hidden h-20 w-[81px] bg-accent/75 nav:block" />
        <div className="absolute bottom-0.5 -left-[18px] h-20 w-[81px] bg-accent/75 nav:-bottom-1.5 nav:left-[47px]" />
        <div className="absolute top-11 -right-2 h-20 w-[81px] bg-accent/75 nav:hidden" />
        <div className="absolute top-[131px] right-[14px] h-[163px] w-[81px] bg-accent/20 nav:hidden" />
      </div>

      <figure className="relative isolate mx-auto flex w-full max-w-[1060px] flex-col items-end nav:translate-x-[7px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 hidden nav:block"
        >
          <div className="absolute -top-[51px] -right-[81px] h-20 w-[162px] bg-accent/20" />
          <div className="absolute top-[29px] left-full h-[83px] w-[81px] bg-accent/20" />
        </div>

        <blockquote className="flex min-h-[388px] w-full items-center rounded-br-md bg-[#141415] p-8 text-xl leading-6 font-medium text-white shadow-[26.694px_18.686px_26.694px_rgba(0,0,0,0.08)] inset-shadow-[0_0_0_1.335px_var(--color-accent)] nav:min-h-56 nav:text-2xl nav:leading-[29px]">
          <p>{quote}</p>
        </blockquote>

        <figcaption className="flex min-h-[73px] w-full flex-col justify-center gap-0.5 rounded-b-md border border-t-0 border-accent bg-accent/[0.36] px-4 py-2.5 text-white nav:w-[335px]">
          <span className="font-serif text-[21.355px] leading-[26px] font-bold">{author.name}</span>
          {author.role && (
            <span className="text-[18.686px] leading-[23px] font-medium">{author.role}</span>
          )}
        </figcaption>
      </figure>
    </section>
  )
}
