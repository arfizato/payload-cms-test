import type { ValueIcon } from './icons'

export type Value = {
  /** Which of the four line marks sits before the name. */
  icon: ValueIcon
  name: string
  description: string
}

export type ValuesProps = {
  /** Small pill above the heading. Omit to hide it. */
  badge?: string
  /** The heading, one entry per line — the break is part of the typography. */
  titleLines: string[]
  items: Value[]
}
