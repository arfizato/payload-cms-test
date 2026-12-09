import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'

import { canEditSection } from '@/access'
import { ArticleDetail } from '@/blocks/Articles/Detail'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'
export const metadata = { robots: { index: false, follow: false } }

export default async function ArticlePreview({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d+$/.test(id) || !Number.isSafeInteger(Number(id))) notFound()

  const payload = await getPayload({ config: await config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user || !canEditSection(user, 'articles')) notFound()

  const article = await payload.findByID({
    collection: 'articles',
    id: Number(id),
    depth: 1,
    draft: true,
    overrideAccess: false,
    user,
    disableErrors: true,
  })
  if (!article) notFound()

  return <ArticleDetail article={article} payload={payload} preview />
}
