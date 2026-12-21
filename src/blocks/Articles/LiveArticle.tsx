'use client'

import { isLivePreviewEvent, mergeData, ready } from '@payloadcms/live-preview'
import { useEffect, useState } from 'react'

import type { Article } from '@/payload-types'

import { ArticleContent } from './Content'

export function LiveArticle({ initialArticle }: { initialArticle: Article }) {
  const [article, setArticle] = useState(initialArticle)

  useEffect(() => {
    const editor = window.opener ?? window.parent
    if (editor === window) return

    const serverURL = window.location.origin
    let revision = 0
    let timer: ReturnType<typeof setTimeout> | undefined

    const onMessage = (event: MessageEvent) => {
      if (event.source !== editor || !isLivePreviewEvent(event, serverURL)) return
      const { collectionSlug, data, locale } = event.data
      if (collectionSlug !== 'articles' || String(data?.id) !== String(initialArticle.id)) return

      const currentRevision = ++revision
      clearTimeout(timer)
      timer = setTimeout(async () => {
        try {
          // Payload populates the draft's category and photo uploads before rendering.
          const merged = await mergeData({
            collectionSlug,
            incomingData: data,
            initialData: { ...initialArticle },
            depth: 1,
            locale,
            serverURL,
          })
          if (currentRevision === revision && String(merged?.id) === String(initialArticle.id)) {
            setArticle(merged)
          }
        } catch {
          // Keep showing the last complete preview if a merge fails.
        }
      }, 200)
    }

    window.addEventListener('message', onMessage)
    ready({ serverURL })
    return () => {
      ++revision
      clearTimeout(timer)
      window.removeEventListener('message', onMessage)
    }
  }, [initialArticle])

  return <ArticleContent article={article} />
}
