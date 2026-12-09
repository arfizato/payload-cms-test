import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { ArticleDetail } from '@/blocks/Articles/Detail'
import config from '@/payload.config'
import '../../styles.css'

export const dynamic = 'force-dynamic'

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayload({ config: await config })
  const {
    docs: [article],
  } = await payload.find({
    collection: 'articles',
    limit: 1,
    depth: 1,
    where: { slug: { equals: slug }, _status: { equals: 'published' } },
  })

  if (!article) notFound()

  return <ArticleDetail article={article} payload={payload} />
}
