'use client'

import React, { useState } from 'react'

import type { ContactProps } from './types'

type Props = Pick<ContactProps, 'fields' | 'servicesLabel' | 'services'> & {
  /** The submit button lives outside this form — see FORM_ID in Component.tsx. */
  formId: string
}

/**
 * The only interactive part of the section: the service chips toggle.
 *
 * Nothing is submitted anywhere — there is no endpoint and no form-builder
 * plugin installed. `onSubmit` is intercepted so the browser does not navigate,
 * which would look like a broken page rather than an unfinished feature.
 */
export const Form: React.FC<Props> = ({ fields, servicesLabel, services, formId }) => {
  const [selected, setSelected] = useState<string[]>([])

  const toggle = (service: string) =>
    setSelected((current) =>
      current.includes(service) ? current.filter((s) => s !== service) : [...current, service],
    )

  const row =
    'grid min-h-[51px] grid-cols-[38%_minmax(0,1fr)] py-2 lg:min-h-[72px] lg:grid-cols-[127px_minmax(0,1fr)] lg:gap-5 lg:py-3'
  const label = 'min-w-0 pr-2 text-sm font-normal text-ink'
  const input =
    'min-w-0 w-full rounded-sm bg-transparent text-base font-semibold text-ink placeholder:text-ink/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:text-[clamp(1.25rem,2.2vw,2rem)]'

  // The asterisk is for sighted users; the `required` attribute on the input is
  // what screen readers announce, so the mark itself is hidden from them.
  const requiredMark = <span aria-hidden="true">*</span>

  return (
    <form
      id={formId}
      className="w-full"
      onSubmit={(e) => {
        e.preventDefault()
      }}
    >
      <div className={`${row} items-center`}>
        <label className={label} htmlFor="contact-name">
          {fields.name.label}
          {requiredMark}
        </label>
        <input
          className={input}
          id="contact-name"
          name="name"
          type="text"
          required
          placeholder={fields.name.placeholder}
        />
      </div>

      <div className={`${row} items-center`}>
        <label className={label} htmlFor="contact-company">
          {fields.company.label}
          {requiredMark}
        </label>
        <input
          className={input}
          id="contact-company"
          name="company"
          type="text"
          required
          placeholder={fields.company.placeholder}
        />
      </div>

      <div className={`${row} items-center`}>
        <label className={label} htmlFor="contact-email">
          {fields.email.label}
          {requiredMark}
        </label>
        <input
          className={input}
          id="contact-email"
          name="email"
          type="email"
          required
          placeholder={fields.email.placeholder}
        />
      </div>

      <div className={`${row} items-start`}>
        <label className={label} htmlFor="contact-message">
          {fields.message.label}
        </label>
        <textarea
          className={`${input} h-20 resize-none leading-tight lg:h-[188px]`}
          id="contact-message"
          name="message"
          rows={3}
          placeholder={fields.message.placeholder}
        />
      </div>

      <fieldset className="mt-8">
        <legend className="mb-5 text-xs font-normal text-ink">{servicesLabel}</legend>

        <div className="flex max-w-[36rem] flex-wrap gap-2">
          {services.map((service) => {
            const active = selected.includes(service)

            return (
              <button
                type="button"
                key={service}
                onClick={() => toggle(service)}
                aria-pressed={active}
                className={`h-10 max-w-full rounded-sm border px-2.5 text-xs font-medium transition-colors md:px-4 lg:max-xl:px-[13px] ${
                  active
                    ? 'border-accent/50 bg-accent/10 text-accent'
                    : 'border-ink/45 bg-[#e5e5e5]/15 text-ink/85 hover:border-ink/75'
                }`}
              >
                {service}
              </button>
            )
          })}
        </div>
      </fieldset>
    </form>
  )
}
