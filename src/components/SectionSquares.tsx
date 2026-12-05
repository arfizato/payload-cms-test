type Square = {
  x: number
  y: number
  width: number
  height: number
  opacity: number
  viewport?: 'mobile' | 'desktop'
  fromBottom?: boolean
}

// Nos métiers and Nos réalisations share most of the Figma motif.
const sharedSquares: Square[] = [
  { x: 403, y: 817, width: 80, height: 80, opacity: 0.2 },
  { x: 484, y: 495, width: 80, height: 79, opacity: 0.15 },
  { x: 403, y: 253, width: 80, height: 79, opacity: 0.15 },
  { x: 403, y: 495, width: 80, height: 79, opacity: 0.15 },
  { x: 323, y: 817, width: 80, height: 80, opacity: 0.2 },
  { x: 323, y: 897, width: 80, height: 81, opacity: 0.2 },
  { x: 162, y: 737, width: 80, height: 80, opacity: 0.2 },
  { x: 968, y: 92, width: 80, height: 80, opacity: 0.15 },
  { x: 887, y: 11, width: 80, height: 79, opacity: 0.15 },
  { x: 887, y: 91, width: 80, height: 80, opacity: 0.15 },
  { x: 162, y: 171, width: 81, height: 83, opacity: 0.2 },
  { x: 162, y: 332, width: 80, height: 81, opacity: 0.2 },
]

const leftSquares: Square[] = [
  { x: 80, y: 91, width: 81, height: 80, opacity: 0.2 },
  { x: 0, y: 92, width: 81, height: 80, opacity: 0.2 },
  { x: 80, y: 171, width: 82, height: 83, opacity: 0.2 },
  { x: 403, y: 10, width: 81, height: 80, opacity: 0.25 },
]

const rightSquares: Square[] = [
  { x: 1049, y: 334, width: 80, height: 79, opacity: 0.25 },
  { x: 1130, y: 253, width: 80, height: 79, opacity: 0.25 },
  { x: 1049, y: 253, width: 80, height: 79, opacity: 0.25 },
]

const upperRightSquares: Square[] = [
  { x: 507, y: -14, width: 81, height: 80, opacity: 0.2 },
  { x: 424, y: -14, width: 81, height: 80, opacity: 0.2 },
  { x: 507, y: 68, width: 81, height: 83, opacity: 0.2 },
  { x: 648, y: -136, width: 81, height: 80, opacity: 0.25 },
]

const layouts = {
  expertises: {
    position: 'top-4 -left-[188px] nav:-top-[11px] nav:left-[46.53%]',
    squares: [...sharedSquares, ...leftSquares, ...rightSquares],
  },
  projects: {
    position: 'top-[469px] -left-[140px] nav:-top-[31px] nav:-left-[423px]',
    squares: [
      ...sharedSquares,
      ...leftSquares,
      { x: 561, y: 447, width: 80, height: 79, opacity: 0.25, viewport: 'desktop' },
      { x: 642, y: 367, width: 80, height: 79, opacity: 0.25, viewport: 'desktop' },
      { x: 561, y: 367, width: 80, height: 79, opacity: 0.25, viewport: 'desktop' },
    ],
  },
  testimonials: {
    position: 'top-[182px] right-[772px] bottom-0',
    squares: [
      ...upperRightSquares,
      { x: 403, y: -36, width: 80, height: 79, opacity: 0.15, fromBottom: true },
      { x: 484, y: -36, width: 80, height: 79, opacity: 0.15, fromBottom: true },
    ],
  },
  missionVision: {
    position: 'top-0 left-[calc(50%_+_127px)] hidden nav:block',
    squares: [
      { x: 0, y: 3, width: 81, height: 80, opacity: 0.2 },
      { x: 80, y: 2, width: 81, height: 80, opacity: 0.2 },
      { x: 80, y: 83, width: 81, height: 83, opacity: 0.2 },
      { x: 162, y: 83, width: 81, height: 83, opacity: 0.2 },
      { x: 162, y: 244, width: 80, height: 81, opacity: 0.2 },
      { x: 484, y: 407, width: 80, height: 79, opacity: 0.15 },
    ],
  },
  team: {
    position: 'top-0 bottom-0 left-0 nav:top-[257px] nav:right-[772px] nav:left-auto',
    squares: [
      ...upperRightSquares.map((square) => ({ ...square, viewport: 'desktop' as const })),
      {
        x: 403,
        y: 39,
        width: 80,
        height: 79,
        opacity: 0.15,
        fromBottom: true,
        viewport: 'desktop',
      },
      {
        x: 484,
        y: 39,
        width: 80,
        height: 79,
        opacity: 0.15,
        fromBottom: true,
        viewport: 'desktop',
      },
      { x: 263, y: 351, width: 81, height: 80, opacity: 0.25, viewport: 'mobile' },
      { x: -60, y: 432, width: 81, height: 80, opacity: 0.2, viewport: 'mobile' },
      { x: -60, y: 512, width: 82, height: 83, opacity: 0.2, viewport: 'mobile' },
      { x: 22, y: 512, width: 81, height: 83, opacity: 0.2, viewport: 'mobile' },
      { x: 263, y: 594, width: 80, height: 79, opacity: 0.15, viewport: 'mobile' },
      { x: 22, y: 673, width: 80, height: 81, opacity: 0.2, viewport: 'mobile' },
    ],
  },
  metiers: {
    position: 'top-[49.8%] -left-[140px] lg:top-[24.16%] lg:-left-[21px]',
    squares: [
      ...sharedSquares,
      ...leftSquares,
      ...rightSquares,
      { x: 807, y: 817, width: 80, height: 80, opacity: 0.5 },
      { x: 1130, y: 737, width: 80, height: 80, opacity: 0.15 },
      { x: 1210, y: 817, width: 80, height: 80, opacity: 0.15 },
    ],
  },
  articleImportant: {
    position: 'top-0 left-[calc(50%_-_543px)]',
    squares: [
      ...sharedSquares.filter(({ y }) => y !== 332),
      ...leftSquares.filter(({ y }) => y === 91 || y === 92),
      ...rightSquares,
      { x: 807, y: 817, width: 80, height: 80, opacity: 0.5 },
    ],
  },
} satisfies Record<string, { position: string; squares: Square[] }>

const viewportClasses = {
  desktop: 'hidden nav:block',
  mobile: 'nav:hidden',
}

export function SectionSquares({
  section,
  placement,
}: {
  section: keyof typeof layouts
  placement?: string
}) {
  const { position, squares }: { position: string; squares: Square[] } = layouts[section]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-[0.32]"
    >
      <div className={`absolute ${placement ?? position}`}>
        {squares.map(({ x, y, width, height, opacity, viewport, fromBottom }) => (
          <div
            key={`${x}-${y}`}
            className={`absolute bg-accent ${viewport ? viewportClasses[viewport] : ''}`}
            style={{ left: x, [fromBottom ? 'bottom' : 'top']: y, width, height, opacity }}
          />
        ))}
      </div>
    </div>
  )
}
