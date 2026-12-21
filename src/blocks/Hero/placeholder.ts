import { asset } from '@/utilities/asset'

import type { HeroProps } from './types'

/**
 * Stand-in content until the Hero global is wired.
 * Reusable afterwards as seed data — see docs/content-architecture.md.
 */
export const heroPlaceholder: HeroProps = {
  layout: 'homepage',
  badge: 'Plusieurs solutions, Une même adresse.',
  title: ["L'art de réinventer vos", 'espaces professionnels.'],
  lede: 'De la conception à la livraison clé en main, Groupe BigArt orchestre chaque détail pour créer des environnements qui reflètent qui vous êtes. Depuis 2008.',
  cta: { label: 'Découvrir nos réalisations', href: '#projets' },
  image: {
    src: asset('/hero-home.webp'),
    alt: 'Plafond sombre avec de grands panneaux lumineux ambrés',
    // Lift the crop on wider screens so the upper amber panel stays in frame.
    focalPoint: 'center calc(50% + max(0px, 15vw - 19.93svh))',
    mobileFocalPoint: '44% center',
    mobileZoom: 2.1,
    mobileOrigin: 'center 57%',
  },
}
