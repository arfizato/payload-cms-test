'use client'

import type { NavbarProps } from './types'

type MobileMenuProps = Pick<NavbarProps, 'links' | 'cta' | 'activeHref'>

export function MobileMenu({ links, cta, activeHref }: MobileMenuProps) {
  return (
    <details
      className="group/menu -mr-1 shrink-0 nav:hidden"
      onKeyDown={(event) => {
        const menu = event.currentTarget
        if (event.key !== 'Escape' || !menu.open) return
        event.preventDefault()
        menu.querySelector('summary')?.focus()
        menu.open = false
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false
      }}
    >
      <summary
        aria-label="Menu principal"
        className="grid size-11 cursor-pointer list-none place-items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden"
      >
        <span className="grid size-9 place-items-center rounded-sm bg-[#e5e5e5]/20 text-[#e5e5e5]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-6 group-open/menu:hidden"
            aria-hidden="true"
          >
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="hidden size-6 group-open/menu:block"
            aria-hidden="true"
          >
            <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </span>
      </summary>

      <nav
        aria-label="Navigation principale"
        className="absolute inset-x-[15px] top-full max-h-[calc(100dvh-82px)] overflow-y-auto rounded-md bg-ink p-2 shadow-lg"
        onClick={(event) => {
          if (!(event.target instanceof Element) || !event.target.closest('a')) return
          const menu = event.currentTarget.closest('details')
          if (menu) menu.open = false
        }}
      >
        {links.map(({ href, label }) => (
          <a
            key={href}
            href={href}
            aria-current={href === activeHref ? 'page' : undefined}
            className="flex min-h-11 items-center rounded-sm px-3 text-sm text-white/80 hover:bg-white/10 focus-visible:bg-white/10 aria-[current=page]:bg-white/10 aria-[current=page]:font-semibold aria-[current=page]:text-white"
          >
            {label}
          </a>
        ))}
        <a
          href={cta.href}
          className="mt-2 flex min-h-11 items-center rounded-sm bg-white/10 px-3 text-sm font-semibold text-white hover:bg-white/20 focus-visible:bg-white/20"
        >
          {cta.label}
        </a>
      </nav>
    </details>
  )
}
