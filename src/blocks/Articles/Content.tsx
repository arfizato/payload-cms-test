import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import { JetBrains_Mono } from 'next/font/google'
import Image from 'next/image'

import type { Article } from '@/payload-types'

import { articleImage } from './image'
import { ArticleSections } from './Sections'

const dateFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: '500',
  display: 'swap',
  preload: false,
})

const articleDate = new Intl.DateTimeFormat('fr-FR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
})

export function ArticleContent({ article }: { article: Article }) {
  const sections = Array.isArray(article.sections) ? article.sections : []
  const category = typeof article.category === 'object' ? article.category : null
  const bodyText = sections.length
    ? sections
        .map(
          ({ title, body }) =>
            `${title || ''} ${body ? convertLexicalToPlaintext({ data: body }) : ''}`,
        )
        .join(' ')
    : article.body
      ? convertLexicalToPlaintext({ data: article.body })
      : ''
  const words = `${article.excerpt || ''} ${bodyText}`.trim().split(/\s+/).length
  const readingMinutes = Math.max(1, Math.ceil(words / 220))
  const heroMedia = typeof article.detailImage === 'object' ? article.detailImage : null
  const hero = heroMedia?.url
    ? { src: heroMedia.url, alt: heroMedia.alt || '' }
    : articleImage(article)
  const date = article.publishedAt ? new Date(article.publishedAt) : null
  const publishedDate = date && !Number.isNaN(date.getTime()) ? articleDate.format(date) : null
  const title = article.title || 'Article sans titre'
  const titleSeparator = title.indexOf(': ')
  const titleLead = titleSeparator >= 0 ? title.slice(0, titleSeparator + 1) : title
  const titleRest = titleSeparator >= 0 ? title.slice(titleSeparator + 2).trim() : ''

  return (
    <article className="bg-[var(--article-paper)] text-ink [--article-paper:#f5f2eb]">
      <header className="relative isolate bg-[#141415] text-[#e5e5e5] nav:bg-black nav:before:absolute nav:before:inset-x-0 nav:before:bottom-0 nav:before:-z-10 nav:before:h-2.5 nav:before:bg-[var(--article-paper)] nav:before:content-['']">
        <div className="mx-auto grid max-w-[1440px] items-start gap-8 px-[15px] pt-[17px] pb-16 nav:grid-cols-[minmax(0,829fr)_minmax(0,477fr)] nav:gap-x-[clamp(28px,3.889vw,56px)] nav:gap-y-16 nav:pt-16 nav:pr-[41px] nav:pb-0 nav:pl-[37px]">
          <h1 className="text-[clamp(2rem,9vw,2.25rem)] leading-[normal] font-bold break-words tracking-[-0.03em] nav:text-[clamp(3.75rem,6.667vw,6rem)] nav:leading-none nav:tracking-[-0.015em]">
            {titleLead}
            {titleRest && (
              <>
                {' '}
                <span className="block first-letter:uppercase">{titleRest}</span>
              </>
            )}
          </h1>

          <div className="order-2 flex min-w-0 flex-col gap-4 nav:order-none nav:min-h-72 nav:justify-between nav:gap-[clamp(40px,5.486vw,79px)]">
            <div className="space-y-4">
              {category && (
                <p className="flex items-center gap-2 text-sm leading-[22px]">
                  <span className="size-3 flex-none bg-current" aria-hidden="true" />
                  {category.title}
                </p>
              )}
              <p className="text-xl leading-6 nav:text-2xl nav:leading-[29px]">{article.excerpt}</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm leading-[18px] font-medium uppercase nav:text-xl nav:leading-[26px]">
              {publishedDate && (
                <time
                  dateTime={article.publishedAt}
                  className={`inline-flex items-center gap-2 ${dateFont.className}`}
                >
                  <span className="size-[13px] flex-none bg-current" aria-hidden="true" />
                  {publishedDate.replaceAll('/', '.')}
                </time>
              )}
              <span className="inline-flex items-center gap-2">
                <span className="size-[13px] flex-none bg-current" aria-hidden="true" />
                {readingMinutes} min de lecture
              </span>
            </div>
          </div>

          <div className="relative order-1 aspect-[372/357] overflow-hidden rounded-sm nav:order-none nav:col-span-2 nav:aspect-[1362/467]">
            <Image
              {...hero}
              fill
              priority
              quality={82}
              sizes="(min-width: 1440px) 1564px, (min-width: 900px) 110vw, 95vw"
              className="object-cover object-[32%_center] nav:scale-[1.1483] nav:object-[center_44%]"
            />
          </div>
        </div>
      </header>

      <ArticleSections sections={sections} body={article.body} />
    </article>
  )
}
