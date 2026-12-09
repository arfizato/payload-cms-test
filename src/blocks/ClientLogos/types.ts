export type ClientLogo = {
  src: string
  alt: string
  /** Intrinsic size of the asset; CSS normalises every logo to one height. */
  width: number
  height: number
  /** Optional — wraps the logo in a link when present. */
  href?: string
  /** Adjustment for an upload that needs extra contrast on the dark desktop strip. */
  darkTreatment?: 'brighten' | 'light-background'
}

export type ClientLogosProps = {
  items: ClientLogo[]
  /**
   * Seconds for one full loop. Higher is slower. Because the track length grows
   * with the number of logos, adjust this if you add or remove several.
   */
  speedSeconds?: number
  /**
   * The mobile band is cream with grayscale logos. This sets the desktop tone.
   * `light` — cream band with grayscale logos. The homepage.
   * `dark` — ink band with grayscale logos. The inner pages, where the
   *          band runs straight on from a dark hero.
   */
  tone?: 'light' | 'dark'
}
