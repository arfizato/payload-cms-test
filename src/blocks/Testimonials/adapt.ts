import type { Testimonial as PayloadTestimonial } from '@/payload-types'

import type { TestimonialsProps } from './types'

/** Section heading and subtitle from Figma, alongside the Payload testimonials. */
const CHROME = {
  badge: 'Témoignages clients',
  titleLines: ['Ils nous font confiance'],
  lede: 'Plus de\u00a020 experts\u00a0avec une moyenne de\u00a010 ans d’expérience\u00a0dans l’espace professionnel, entièrement dédiés à la réussite de votre projet.',
}

/**
 * Payload documents → component props.
 *
 * The image is optional: a testimonial without one, or whose upload is not
 * populated, still shows — just without a logo or portrait beside the name.
 */
export const adaptTestimonials = (docs: PayloadTestimonial[]): TestimonialsProps => ({
  ...CHROME,
  items: docs.map((doc) => {
    const media = typeof doc.image === 'object' && doc.image !== null ? doc.image : null
    const kind = doc.imageKind === 'avatar' ? 'avatar' : 'logo'

    return {
      quote: doc.quote,
      author: doc.author,
      role: doc.role ?? undefined,
      rating: doc.rating ?? 5,
      image: media?.url
        ? {
            src: media.url,
            // A logo's alt names the company; the role line carries it when the
            // upload has no alt of its own.
            alt: media.alt || doc.role || doc.author,
            kind,
            width: media.width ?? 96,
            height: media.height ?? 96,
          }
        : undefined,
    }
  }),
})
