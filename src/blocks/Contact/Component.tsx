import Image from 'next/image'
import React from 'react'

import mapArtwork from './contact-map.webp'
import { Form } from './Form'
import type { ContactDetail, ContactProps } from './types'

const ICONS: Record<ContactDetail['icon'], React.ReactNode> = {
  location: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 006 6l1.5-2 4 1.5v3a1.5 1.5 0 01-1.7 1.5A17 17 0 015 5.2 1.5 1.5 0 016.5 3.5z" />
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 5.5L20 7" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
}

/** The submit button sits outside the <form>, so it needs this to reach it. */
const FORM_ID = 'contact-form'

const Icon: React.FC<{ name: ContactDetail['icon'] }> = ({ name }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="mt-px flex-none text-ink/55"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {ICONS[name]}
  </svg>
)

const MapPanel: React.FC<{ query: string; label: string }> = ({ query, label }) => {
  const search = encodeURIComponent(query)

  return (
    <a
      aria-label={`Ouvrir dans Google Maps — ${label}`}
      className="relative isolate flex h-[200px] w-full items-end justify-end overflow-hidden rounded-sm bg-[#e8e8e8] p-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
      href={`https://www.google.com/maps/search/?api=1&query=${search}`}
      target="_blank"
      rel="noreferrer noopener"
    >
      <Image
        src={mapArtwork}
        alt=""
        unoptimized
        className="pointer-events-none absolute top-[calc(50%+23.5px)] left-1/2 -z-10 h-auto w-[max(100%,573px)] max-w-none -translate-x-1/2 -translate-y-1/2"
      />
      <span className="rounded-sm bg-paper px-3 py-2 text-xs font-semibold text-navy shadow-sm">
        Ouvrir dans Google Maps
      </span>
    </a>
  )
}

/**
 * "Envoyer un message" — contact form on the left, practical details on the right.
 *
 * Server component; only the form's chip state is client-side.
 */
export const Contact: React.FC<ContactProps> = ({
  headingLines,
  map,
  fields,
  servicesLabel,
  services,
  submitLabel,
  details,
}) => (
  <section
    id="contact"
    className="lattice lattice--contact relative overflow-hidden bg-cream px-[15px] pt-[50px] pb-[60px] text-ink lg:px-gutter lg:pt-[clamp(64px,7.08vw,102px)] lg:pb-[clamp(64px,8.2vw,118px)]"
  >
    <div className="relative grid gap-8 lg:min-h-[clamp(780px,59.3vw,854px)] lg:grid-cols-[minmax(0,826px)_minmax(0,364px)] lg:grid-rows-[1fr_auto] lg:justify-between lg:gap-x-[clamp(40px,6vw,96px)]">
      <div className="min-w-0">
        <h2 className="mb-4 flex min-h-[76px] flex-col justify-center text-[32px] leading-tight font-bold tracking-[-0.045em] lg:mb-16 lg:text-[clamp(2.5rem,4.45vw,4rem)] lg:tracking-[-0.023em]">
          {headingLines.map((line) => (
            <span className="block" key={line}>
              {line}
            </span>
          ))}
        </h2>

        <Form formId={FORM_ID} fields={fields} servicesLabel={servicesLabel} services={services} />
      </div>

      <button
        type="submit"
        form={FORM_ID}
        className="h-11 w-full rounded-md bg-accent px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 lg:col-start-2 lg:row-start-2 lg:w-[240px] lg:justify-self-end"
      >
        {submitLabel}
      </button>

      <div className="flex min-w-0 flex-col gap-6 lg:col-start-2 lg:row-start-1">
        <MapPanel query={map.query} label={map.label} />

        {details.map((detail) => (
          <div key={detail.label}>
            <h3 className="mb-2 font-serif text-[24px] leading-[1.1] font-semibold">
              {detail.label}
            </h3>
            <p className="flex items-start gap-2 text-base leading-[1.1] font-medium break-words">
              <Icon name={detail.icon} />
              <span className="min-w-0">{detail.value}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
)
