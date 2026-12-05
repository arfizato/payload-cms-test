import Image from 'next/image'
import React from 'react'

import type { ProjectCardData } from './types'

const IMAGE_SHAPES = {
  carousel: 'aspect-[4/3]',
  index: 'aspect-[372/253] rounded-sm lg:aspect-[437/253]',
} as const

export type ProjectCardVariant = keyof typeof IMAGE_SHAPES

/**
 * One project card. Shared by the homepage carousel and the /projets grid so the
 * two cannot drift — the carousel had its own copy until the index page needed
 * the same markup.
 *
 * Server component: nothing here is interactive. `variant` is a plain string so
 * it still crosses the boundary when the client-side carousel renders this.
 */
export const ProjectCard: React.FC<{
  project: ProjectCardData
  sizes?: string
  variant?: ProjectCardVariant
  className?: string
}> = ({ project, sizes = '(max-width: 768px) 100vw, 46vw', variant = 'carousel', className }) => (
  <article className={`flex min-w-0 flex-col ${className ?? ''}`}>
    <div className={`relative w-full overflow-hidden bg-ink/5 ${IMAGE_SHAPES[variant]}`}>
      <Image
        className="object-cover"
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
        quality={82}
      />
    </div>

    {/* The compact tags sit beside the sector on desktop and in the homepage carousel. */}
    {(project.sector || project.city || project.tags.length > 0) && (
      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        {(project.sector || project.city) && (
          <p className="flex items-center gap-2 text-[13px] font-medium text-accent">
            <span aria-hidden="true" className="inline-block size-2.5 bg-accent" />
            {[project.sector, project.city].filter(Boolean).join('. ')}.
          </p>
        )}

        {project.tags.length > 0 && (
          <ul
            className={`ml-auto flex max-w-[60%] flex-wrap justify-end gap-x-2 gap-y-1.5 max-sm:ml-0 max-sm:max-w-none max-sm:justify-start ${variant === 'index' ? 'max-md:hidden' : ''}`}
          >
            {project.tags.map((tag) => (
              <li
                className="bg-accent/10 p-0.5 text-[12px] leading-[12px] font-semibold text-accent"
                key={tag}
              >
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    )}

    <h3 className="mt-1 font-sans text-[clamp(1.25rem,1.7vw,1.55rem)] leading-tight font-bold tracking-[-0.01em]">
      {project.title}
    </h3>

    {project.summary && (
      <p className="mt-1 max-w-[52ch] text-[15px] leading-[1.5] text-ink/80">{project.summary}</p>
    )}

    {variant === 'index' && project.tags.length > 0 && (
      <ul className="mt-3 flex flex-wrap gap-2 md:hidden" aria-label="Métiers">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-sm border border-navy/40 px-3 py-2 text-xs font-medium text-navy"
          >
            {tag}
          </li>
        ))}
      </ul>
    )}
  </article>
)
