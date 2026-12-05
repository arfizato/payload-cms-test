import Image from 'next/image'
import React from 'react'

import articleLogo from './article-navbar-logo.svg'
import { MobileMenu } from './MobileMenu'
import type { NavbarProps } from './types'

export const Navbar: React.FC<NavbarProps> = ({ brand, links, cta, activeHref, variant }) => {
  const article = variant === 'article'

  return (
    <header
      className={`absolute inset-x-0 top-0 z-10 flex h-[86px] items-center gap-8 px-gutter text-white max-nav:h-[82px] max-nav:justify-between max-nav:px-[15px] ${article ? 'nav:mx-auto nav:h-[94px] nav:max-w-[1440px] nav:justify-between nav:px-[39px]' : ''}`}
    >
      <a className="flex flex-none items-center" href={brand.href}>
        {article ? (
          <picture>
            <source media="(min-width: 900px)" srcSet={articleLogo.src} />
            <Image
              className="h-auto w-[122px]"
              src={brand.src}
              alt={brand.alt}
              width={brand.width}
              height={brand.height}
              loading="eager"
              fetchPriority="high"
            />
          </picture>
        ) : (
          <Image
            className="h-auto w-[clamp(76px,7vw,96px)] max-nav:w-[122px]"
            src={brand.src}
            alt={brand.alt}
            width={brand.width}
            height={brand.height}
            priority
          />
        )}
      </a>

      <nav
        className={`mx-auto flex items-center gap-[clamp(14px,2.2vw,30px)] max-nav:hidden ${article ? 'nav:absolute nav:left-1/2 nav:-translate-x-1/2 nav:gap-[clamp(12px,calc(5vw-32px),40px)]' : ''}`}
      >
        {links.map((link) => (
          <a
            className={`${article ? 'text-base leading-[14px] font-medium tracking-[0.16px] text-white hover:text-white/75' : `text-sm hover:text-white ${link.href === activeHref ? 'font-semibold text-white' : 'font-medium text-white/75'}`} transition-colors`}
            href={link.href}
            key={link.label}
            aria-current={link.href === activeHref ? 'page' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        className={`inline-flex items-center gap-2 whitespace-nowrap transition-opacity hover:opacity-70 max-nav:hidden ${article ? 'w-[221px] justify-center text-base leading-[14px] font-bold tracking-[0.16px]' : 'text-sm font-semibold'}`}
        href={cta.href}
      >
        {cta.label}
        <svg
          width={article ? 16 : 11}
          height={article ? 16 : 11}
          viewBox="0 0 11 11"
          aria-hidden="true"
        >
          <path
            d={article ? 'M5.5 1.5v8m0 0-3-3m3 3 3-3' : 'M1.5 9.5L9.5 1.5M9.5 1.5H3.5M9.5 1.5V7.5'}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>

      <MobileMenu links={links} cta={cta} activeHref={activeHref} />
    </header>
  )
}
