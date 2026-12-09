import Image from 'next/image'
import Link from 'next/link'
import type { Payload } from 'payload'

import { Contact, adaptContact } from '@/blocks/Contact'
import { Footer, adaptFooter } from '@/blocks/Footer'
import { Navbar, navbarPlaceholder } from '@/components/Navbar'
import { SectionTag } from '@/components/SectionTag'
import type { Article } from '@/payload-types'

import { ArticleContent } from './Content'
import { articleImage } from './image'
import { LiveArticle } from './LiveArticle'

export async function ArticleDetail({
  article,
  payload,
  preview = false,
}: {
  article: Article
  payload: Payload
  preview?: boolean
}) {
  const category = typeof article.category === 'object' ? article.category : null
  const relatedQuery = {
    collection: 'articles',
    depth: 1,
    limit: 3,
    sort: ['-publishedAt', '-id'],
    where: { _status: { equals: 'published' }, id: { not_equals: article.id } },
  } as const
  const [footer, siteInfo, { docs: services }, recent, sameCategory] = await Promise.all([
    payload.findGlobal({ slug: 'footer', depth: 0 }),
    payload.findGlobal({ slug: 'site-info', depth: 0 }),
    payload.find({ collection: 'services', depth: 0, limit: 20, sort: 'order' }),
    payload.find({ ...relatedQuery, sort: [...relatedQuery.sort] }),
    category &&
      payload.find({
        ...relatedQuery,
        sort: [...relatedQuery.sort],
        where: { ...relatedQuery.where, category: { equals: category.id } },
      }),
  ])
  const sameCategoryArticles = sameCategory?.docs ?? []
  const related = sameCategoryArticles
    .concat(recent.docs.filter(({ id }) => !sameCategoryArticles.some((item) => item.id === id)))
    .slice(0, 3)

  return (
    <>
      <div className="relative h-[82px] bg-[#141415] nav:h-[94px] nav:bg-black">
        <Navbar {...navbarPlaceholder} activeHref="/actualites" variant="article" />
      </div>
      {preview ? (
        <LiveArticle key={article.id} initialArticle={article} />
      ) : (
        <ArticleContent article={article} />
      )}

      {related.length > 0 && (
        <section className="bg-cream px-gutter py-[clamp(48px,5vw,80px)] text-navy">
          <div className="mx-auto max-w-[1440px]">
            <SectionTag tone="light">Blog</SectionTag>
            <div className="mt-3 mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-[clamp(2.25rem,4vw,4rem)] leading-tight font-bold">
                À lire aussi
              </h2>
              <Link
                href="/actualites#articles"
                className="text-sm font-medium underline underline-offset-4"
              >
                Voir toutes les actualités
              </Link>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {related.map((item) => (
                <Link key={item.id} href={`/actualites/${item.slug}`} className="group">
                  <div className="relative aspect-[437/253] overflow-hidden rounded-sm">
                    <Image
                      {...articleImage(item)}
                      fill
                      sizes="(min-width: 768px) 31vw, 95vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="mt-4 font-sans text-xl font-semibold group-hover:underline">
                    {item.title}
                  </h3>
                  <span className="mt-2 inline-block text-sm uppercase">Lire</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <Contact {...adaptContact(siteInfo)} />
      <Footer {...adaptFooter(footer, services, siteInfo)} />
    </>
  )
}
