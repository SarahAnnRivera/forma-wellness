export default async function handler(
  req: {
    method?: string
    query: Record<string, string | string[] | undefined>
  },
  res: {
    status: (code: number) => {
      json: (body: unknown) => void
    }
    setHeader: (name: string, value: string) => void
  }
) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed',
    })
  }

  const key = process.env.HEYCATCH_API_KEY

  if (!key) {
    return res.status(503).json({
      error: 'HeyCatch is not configured',
    })
  }

  const base = 'https://api.heycatch.ai/v1/articles'
  const slug = req.query.slug

  const url = new URL(
    typeof slug === 'string'
      ? `${base}/${encodeURIComponent(slug)}`
      : base
  )

  url.searchParams.set('key', key)

  if (!slug) {
    url.searchParams.set('limit', '50')
    url.searchParams.set(
      'offset',
      String(req.query.offset || '0')
    )
  }

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(10000),
    })

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Unable to retrieve articles',
      })
    }

    const data = await response.json()

    res.setHeader(
      'Cache-Control',
      'public, s-maxage=120, stale-while-revalidate=60'
    )

    return res.status(200).json(data)
  } catch {
    return res.status(503).json({
      error: 'Articles temporarily unavailable',
    })
  }
}