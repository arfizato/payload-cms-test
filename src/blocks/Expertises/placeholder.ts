import { asset } from '@/utilities/asset'

import type { ExpertisesProps } from './types'

/**
 * Starter content for the expertise rows. Published copy comes from Payload.
 */
const description =
  'Systèmes démontables, vitrés ou pleins, testés acoustiquement. Distributeur exclusif ABCD International en Tunisie depuis 2008.'

const item = (title: string, copy = description) => ({
  title,
  description: copy,
  link: { label: 'Découvrir', href: '#' },
  image: {
    src: asset('/nos-expertise-1601.webp'),
    alt: title,
    caption: 'Systèmes ABCD International',
  },
})

export const expertisesPlaceholder: ExpertisesProps = {
  badge: 'Nos métiers',
  headingLines: ['Six expertises.', 'Une seule équipe.'],
  items: [
    item('Cloisonnement'),
    item(
      'Signalétique',
      'Enseignes lumineuses et non lumineuses, signalétique directionnelle et informationnelle, habillage de vitres, lettres découpées en relief, totems d’entrée.',
    ),
    item('Traitement du vitrage'),
    item('Habillage de surface'),
    item('Agencement sur mesure'),
  ],
}
