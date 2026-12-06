export type Article = {
  id: string
  slug: string
  title: string
  meta_description: string
  published: string
  updated: string
  read_time: number
  keywords: string[]
  language: string
  published_at: string
  updated_at: string
  featured_image: string
  hero_image_url: string
}

export type FullArticle = Article & {
  content_html: string
  content_markdown: string
  jsonLd: Record<string, unknown>
}

type ArticleResponse = {
  articles: Article[]
  total: number
  limit: number
  offset: number
}

export async function getArticles(): Promise<Article[]> {
  const articles: Article[] = []
  let offset = 0

  while (true) {
    const response = await fetch(
      `/api/articles?offset=${offset}`
    )

    if (!response.ok) {
      throw new Error('Unable to load articles')
    }

    const data: ArticleResponse = await response.json()

    articles.push(...data.articles)

    if (
      articles.length >= data.total ||
      data.articles.length === 0
    ) {
      break
    }

    offset += 50
  }

  return articles
}

export async function getArticle(
  slug: string
): Promise<FullArticle | null> {
  const response = await fetch(
    `/api/articles?slug=${encodeURIComponent(slug)}`
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error('Unable to load article')
  }

  const data = await response.json()

  return data.article
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })
}