import Image, { getImageProps } from 'next/image'
import React from 'react'

import { SectionTag } from '@/components/SectionTag'

import type { HeroProps } from './types'

export const Hero: React.FC<HeroProps> = ({ badge, title, lede, cta, image }) => {
  const focalPoint = image.focalPoint ?? 'center 62%'
  const imageProps = {
    className:
      '-z-20 object-cover [object-position:var(--hero-focal-point)] max-nav:origin-top max-nav:[object-position:var(--hero-mobile-focal-point)] max-nav:[scale:var(--hero-mobile-zoom)]',
    style: {
      '--hero-focal-point': focalPoint,
      '--hero-mobile-focal-point': image.mobileFocalPoint ?? focalPoint,
      '--hero-mobile-zoom': image.mobileZoom ?? 1,
    } as React.CSSProperties,
    src: image.src,
    alt: image.alt,
    fill: true,
    sizes: '100vw',
    quality: 82,
  }

  const mobile = image.mobileSrc
    ? getImageProps({ ...imageProps, src: image.mobileSrc }).props
    : undefined

  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden px-gutter pt-[120px] pb-[clamp(72px,12vh,132px)] text-white max-nav:items-end max-nav:px-[15px] max-nav:pt-[108px] max-nav:pb-8">
      {mobile ? (
        <picture>
          <source media="(width < 900px)" sizes={mobile.sizes} srcSet={mobile.srcSet} />
          {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps supplies optimized sources for picture. */}
          <img
            {...getImageProps({ ...imageProps, loading: 'eager', fetchPriority: 'high' }).props}
          />
        </picture>
      ) : (
        <Image {...imageProps} priority />
      )}
      {/* Keep the navigation and hero copy legible over the image. */}
      <div className="hero-scrim absolute inset-0 -z-10" aria-hidden="true" />

      <div className="w-full max-w-[940px]">
        {badge && (
          <p className="mb-[30px] max-nav:mb-2 max-nav:[&>span]:h-9 max-nav:[&>span]:bg-[#e5e5e5]/15 max-nav:[&>span]:text-sm max-nav:[&>span>span]:hidden">
            <SectionTag>{badge}</SectionTag>
          </p>
        )}

        <h1 className="mb-[26px] max-w-[14ch] text-[clamp(2.6rem,6.2vw,5.1rem)] leading-[1.03] font-bold max-nav:mb-4 max-nav:max-w-none max-nav:text-[clamp(1.875rem,9vw,2.25rem)] max-nav:leading-[1.2] max-nav:tracking-[-0.03em] max-nav:text-[#e5e5e5]">
          {title}
        </h1>

        {lede && (
          <p className="mb-8 max-w-[54ch] text-[15px] leading-[1.62] text-white/75 max-nav:mb-0 max-nav:max-w-none max-nav:text-base max-nav:leading-[1.2] max-nav:font-semibold max-nav:text-[#e5e5e5]">
            {lede}
          </p>
        )}

        {cta && (
          <a
            className="inline-flex items-center gap-3 rounded-lg bg-paper px-6 py-[14px] text-[0.9rem] font-medium text-ink transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-14px_rgba(0,0,0,0.9)] max-nav:mt-8 max-nav:min-h-16 max-nav:w-full max-nav:justify-center max-nav:gap-2 max-nav:rounded-md max-nav:bg-[#e5e5e5] max-nav:text-center max-nav:text-base max-nav:font-semibold max-nav:text-navy"
            href={cta.href}
          >
            {cta.label}
            <svg className="shrink-0" width="13" height="13" viewBox="0 0 13 13" aria-hidden="true">
              <path
                d="M6.5 1.5v10M6.5 11.5L2.5 7.5M6.5 11.5l4-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        )}
      </div>
    </section>
  )
}
