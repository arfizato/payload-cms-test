'use client'

import { useRef, useState, type ReactNode } from 'react'

export function ArticlePhotoCarousel({ slides }: { slides: ReactNode[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  function goTo(index: number) {
    const track = trackRef.current
    if (track) track.scrollTo({ left: index * track.clientWidth })
  }

  return (
    <div>
      <div
        ref={trackRef}
        role="group"
        aria-label="Carrousel de photos"
        tabIndex={0}
        onScroll={({ currentTarget }) => {
          setActive(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))
        }}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-accent motion-reduce:scroll-auto"
      >
        {slides.map((slide, index) => (
          <div key={index} className="w-full shrink-0 snap-start">
            {slide}
          </div>
        ))}
      </div>
      <div
        role="group"
        className="mt-[15px] flex flex-wrap justify-center"
        aria-label="Choisir une photo"
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Photo ${index + 1} sur ${slides.length}`}
            aria-current={index === active ? 'true' : undefined}
            onClick={() => goTo(index)}
            className="grid h-6 w-4 place-items-center text-accent focus-visible:outline-2"
          >
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full bg-current ${index === active ? '' : 'opacity-50'}`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
