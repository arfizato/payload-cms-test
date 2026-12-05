import { Onest } from 'next/font/google'
import React from 'react'

const onest = Onest({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--font-onest',
})

const innerPageHeroPill =
  'h-10 max-w-full justify-center bg-[#e5e5e5]/5 px-2 text-base font-normal text-[#e5e5e5] shadow-[0_0_1px_rgba(0,0,0,0.32)] max-nav:h-9 max-nav:bg-[#e5e5e5]/[0.13] max-nav:text-sm'

const lightPillSizes = {
  default: 'h-8 border-[0.5px] border-accent px-[13px] text-sm',
  large:
    'h-10 min-w-[147px] justify-center border-[0.5px] border-accent px-[17px] text-base font-normal',
  compact:
    'h-8 w-[132px] max-w-full justify-center px-2 text-sm font-normal inset-shadow-[0_0_0_0.5px_var(--color-accent)]',
}

/**
 * The design's "Section Tag" — the small plate with a square marker that sits
 * above a section heading.
 *
 * Styles from the design:
 *   homepage-hero — 36px Onest pill, with a marker on desktop.
 *   projects-hero — Onest pill, 40px on desktop and 36px on mobile.
 *   actualites-hero — Inter on desktop, Onest on mobile.
 *   contact-hero — same plate as Actualités, with Onest at both sizes.
 *   metiers-hero — Onest pill, with a wider plate for the Nos métiers label.
 *   about-hero — Onest pill for À propos.
 *   dark  — over a photograph: 40px high, 16/22 text, a fill so faint (5%) that
 *           the 1px shadow is what separates it from the image.
 *   light — on cream: 32px high with 14/22 text, or 40px high with 16/22 text.
 *           Half-transparent white behind a hairline accent border.
 *   ink   — for Actualités: 32px high with 14/22 text, a 35% white fill,
 *           and a cream border and shadow.
 *
 * It renders a span, so the caller owns the spacing below it.
 */
export const SectionTag: React.FC<{
  children: React.ReactNode
  tone?:
    | 'dark'
    | 'light'
    | 'ink'
    | 'homepage-hero'
    | 'projects-hero'
    | 'actualites-hero'
    | 'contact-hero'
    | 'metiers-hero'
    | 'about-hero'
  size?: keyof typeof lightPillSizes
}> = ({ children, tone = 'dark', size = 'default' }) => {
  const plate = {
    dark: 'h-10 px-4 text-[16px] bg-[#E5E5E5]/5 text-[#E5E5E5] shadow-[0_0_1px_rgba(0,0,0,0.32)]',
    light: `bg-[rgba(255,255,255,0.51)] text-accent shadow-[0_0_1px_rgba(169,30,35,0.32)] ${lightPillSizes[size]}`,
    // An inset shadow keeps the half-pixel border from snapping to a full pixel.
    ink: 'h-8 min-w-[116px] justify-center bg-white/35 px-[14px] text-[14px] font-normal text-cream shadow-[0_0_1px_rgba(251,249,238,0.32)] inset-shadow-[0_0_0_0.5px_var(--color-cream)]',
    'homepage-hero': `h-9 w-[301px] max-w-full justify-center bg-[#e5e5e5]/[0.13] px-3 text-sm font-normal text-[#e5e5e5] shadow-[0_0_1px_rgba(0,0,0,0.32)] max-nav:w-[288px] ${onest.className}`,
    'projects-hero': `${innerPageHeroPill} w-[139px] max-nav:w-[116px] ${onest.className}`,
    'actualites-hero': `${innerPageHeroPill} w-[116px] font-sans max-nav:w-[100px] max-nav:[font-family:var(--font-onest)] ${onest.variable}`,
    'contact-hero': `${innerPageHeroPill} w-[116px] max-nav:w-[100px] ${onest.className}`,
    'metiers-hero': `${innerPageHeroPill} w-[142px] max-nav:w-[110px] ${onest.className}`,
    'about-hero': `${innerPageHeroPill} w-[120px] max-nav:w-[90px] ${onest.className}`,
  }[tone]

  const marker = tone === 'light' ? 'bg-accent' : tone === 'ink' ? 'bg-cream' : 'bg-[#E5E5E5]'

  return (
    <span className={`inline-flex items-center gap-2 rounded-[4px] leading-[22px] ${plate}`}>
      <span
        aria-hidden="true"
        className={`inline-block size-3 flex-none ${marker} ${tone.endsWith('-hero') ? 'max-nav:hidden' : ''}`}
      />
      {children}
    </span>
  )
}
