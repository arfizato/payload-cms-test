import { RichText } from '@payloadcms/richtext-lexical/react'
import Image from 'next/image'

import { SectionSquares } from '@/components/SectionSquares'
import type { Article } from '@/payload-types'

import { ArticlePhotoCarousel } from './PhotoCarousel'

type ArticleSection = NonNullable<Article['sections']>[number]
type Photo = { src: string; alt: string; caption?: string | null }

const prose =
  '[&_p+p]:mt-4 [&_a]:underline [&_h2]:mt-8 [&_h2]:text-3xl [&_h3]:mt-6 [&_h3]:text-2xl [&_ol]:list-decimal [&_ol]:pl-6 [&_ul]:list-disc [&_ul]:pl-6'

function ArticlePhoto({ photo, frame, sizes }: { photo: Photo; frame: string; sizes: string }) {
  return (
    <figure className="min-w-0">
      <div className={`relative overflow-hidden rounded-sm bg-ink/5 ${frame}`}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      </div>
      {photo.caption && (
        <figcaption className="mt-2 text-sm text-ink/70">{photo.caption}</figcaption>
      )}
    </figure>
  )
}

function SectionPhotos({ images, layout }: Pick<ArticleSection, 'images' | 'layout'>) {
  const photos = (images ?? []).flatMap(({ image, caption }) =>
    typeof image === 'object' && image?.url
      ? [{ src: image.url, alt: image.alt || '', caption }]
      : [],
  )
  if (!photos.length) return null

  const important = layout === 'important'
  const fullSizes = important ? '95vw' : '(min-width: 1100px) 1038px, 95vw'

  if (layout === 'carousel') {
    const slides = photos.map((photo, index) => (
      <ArticlePhoto
        key={index}
        photo={photo}
        frame="aspect-[366/400] md:aspect-[1038/379]"
        sizes={fullSizes}
      />
    ))
    return slides.length === 1 ? slides[0] : <ArticlePhotoCarousel slides={slides} />
  }

  const [first, second, third, fourth] = photos
  if (!second) {
    return (
      <ArticlePhoto
        photo={first}
        frame={`aspect-[372/445] ${important ? 'md:aspect-[1358/480]' : 'md:aspect-[1038/570]'}`}
        sizes={fullSizes}
      />
    )
  }

  if (!third) {
    return (
      <div className="grid gap-4 md:grid-cols-[minmax(0,352fr)_minmax(0,670fr)]">
        <ArticlePhoto
          photo={first}
          frame="aspect-[372/389] md:aspect-[352/548]"
          sizes={
            important
              ? '(min-width: 768px) 33vw, 95vw'
              : '(min-width: 1100px) 352px, (min-width: 768px) 33vw, 95vw'
          }
        />
        <ArticlePhoto
          photo={second}
          frame="aspect-[372/232] md:aspect-[670/548]"
          sizes={
            important
              ? '(min-width: 768px) 62vw, 95vw'
              : '(min-width: 1100px) 670px, (min-width: 768px) 62vw, 95vw'
          }
        />
      </div>
    )
  }

  const halfSizes = important
    ? '(min-width: 768px) 48vw, 95vw'
    : '(min-width: 1100px) 511px, (min-width: 768px) 48vw, 95vw'
  return (
    <div className="grid gap-4 md:gap-6">
      <ArticlePhoto photo={first} frame="aspect-[372/445] md:aspect-[1358/480]" sizes={fullSizes} />
      <div className="grid items-start gap-4 md:grid-cols-2">
        <ArticlePhoto
          photo={second}
          frame="aspect-[372/389] md:aspect-[671/546]"
          sizes={halfSizes}
        />
        <div className="grid gap-4">
          <ArticlePhoto
            photo={third}
            frame="aspect-[372/389] md:aspect-[671/380]"
            sizes={halfSizes}
          />
          {fourth && (
            <ArticlePhoto
              photo={fourth}
              frame="aspect-[372/389] md:aspect-[671/150]"
              sizes={halfSizes}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export function ArticleSections({ sections, body }: Pick<Article, 'sections' | 'body'>) {
  if (!sections?.length) {
    return (
      body && (
        <div className="px-gutter pt-[clamp(48px,8vw,128px)] pb-[clamp(40px,4.5vw,64px)]">
          <div className="mx-auto max-w-[1440px]">
            <RichText
              data={body}
              className={`max-w-[1040px] text-[clamp(1rem,1.65vw,1.5rem)] leading-relaxed ${prose}`}
            />
          </div>
        </div>
      )
    )
  }

  return (
    <div className="space-y-16 pt-[27px] pb-16 md:space-y-32 md:pt-[54px] md:pb-[138px]">
      {sections.map((section, index) => {
        const important = section.layout === 'important'
        const carousel = section.layout === 'carousel'

        return (
          <section
            key={section.id ?? index}
            className={`md:px-gutter ${carousel ? 'px-[18px] md:py-[87.5px]' : 'px-[15px]'} ${important ? 'relative isolate' : ''}`}
          >
            {important && (
              <div className="pointer-events-none absolute inset-x-0 -top-[230px] bottom-0 -z-10 hidden nav:block">
                <SectionSquares section="articleImportant" />
              </div>
            )}
            <div className={important ? undefined : 'mx-auto max-w-[1038px]'}>
              <h2 className="mb-3 flex items-center gap-3 font-sans text-2xl leading-[1.2] font-bold tracking-normal text-accent md:gap-6 md:py-2">
                <span className="size-6 flex-none bg-accent" aria-hidden="true" />
                {section.title}
              </h2>
              <RichText
                data={section.body}
                className={`mb-6 text-base leading-[1.2] font-medium text-[#121212] last:mb-0 md:text-2xl ${prose}`}
              />
              <SectionPhotos images={section.images} layout={section.layout} />
            </div>
          </section>
        )
      })}
    </div>
  )
}
