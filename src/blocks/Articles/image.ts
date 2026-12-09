import type { Article } from '@/payload-types'

export function articleImage(article: Article) {
  const image = typeof article.image === 'object' ? article.image : null
  return { src: image?.url || '/about-hero.webp', alt: image?.alt || '' }
}
