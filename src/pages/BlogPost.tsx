import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DOMPurify from 'dompurify'
import { getArticle, formatDate } from '../services/heycatch'
import type { FullArticle } from '../services/heycatch'
import '../blog.css'

function prepareContent(html: string) {
  const clean = DOMPurify.sanitize(html, {
    FORBID_TAGS: ['script', 'style', 'iframe'],
    FORBID_ATTR: ['style'],
  })

  const doc = new DOMParser().parseFromString(
    clean,
    'text/html'
  )

  const headings = Array.from(
    doc.querySelectorAll('h2[id]')
  )
    .filter((heading) => heading.id !== 'faq')
    .map((heading) => ({
      id: heading.id,
      title: heading.textContent || '',
    }))

  let takeaways = ''

  const first = doc.body.firstElementChild

  if (
    first?.tagName === 'H2' &&
    first.textContent?.trim().toLowerCase() ===
      'key takeaways'
  ) {
    const next = first.nextElementSibling

    if (
      next &&
      ['UL', 'OL'].includes(next.tagName)
    ) {
      takeaways = first.outerHTML + next.outerHTML
      first.remove()
      next.remove()
    }
  }

  return {
    takeaways,
    headings,
    body: doc.body.innerHTML,
  }
}

function BlogPost() {
  const { slug } = useParams()
  const [article, setArticle] =
    useState<FullArticle | null>(null)

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    setLoading(true)
    setError(false)
    setArticle(null)

    window.scrollTo(0, 0)

    getArticle(slug || '')
      .then((data) => {
        if (active) setArticle(data)
      })
      .catch(() => {
        if (active) setError(true)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  const canonical =
    `https://www.formaprivatewellness.com/blog/${encodeURIComponent(slug || '')}`

  const content = article
    ? prepareContent(article.content_html)
    : null

  const structuredData =
    article?.jsonLd &&
    Object.keys(article.jsonLd).length > 0
      ? {
          ...article.jsonLd,
          url: article.jsonLd.url || canonical,
          mainEntityOfPage:
            article.jsonLd.mainEntityOfPage || canonical,
        }
      : null

  return (
    <div className="site-shell">
      <title>
        {article?.title || 'Planning & Research | FORMA'}
      </title>

      {article && (
        <>
          <meta
            name="description"
            content={article.meta_description}
          />

          <meta
            property="og:title"
            content={article.title}
          />

          <meta
            property="og:description"
            content={article.meta_description}
          />

          <meta property="og:type" content="article" />

          <link rel="canonical" href={canonical} />

          {structuredData && (
            <script type="application/ld+json">
              {JSON.stringify(structuredData).replace(
                /</g,
                '\\u003c'
              )}
            </script>
          )}
        </>
      )}

      <header className="site-header">
        <Link className="header-logo" to="/">
          FORMA
        </Link>

        <span className="header-descriptor">
          PRIVATE WELLNESS
        </span>

        <nav className="main-nav">
          <Link to="/move">Move</Link>
          <Link to="/restore">Restore</Link>
          <Link to="/refresh">Refresh</Link>
        </nav>
      </header>

      <main className="research-page">
        <div className="post-container">
          <Link className="research-back" to="/blog">
            ← Planning & Research
          </Link>

          {loading && <p>Loading article...</p>}

          {error && (
            <p>
              This article is temporarily unavailable.
              Please check back shortly.
            </p>
          )}

          {!loading && !error && !article && (
            <>
              <h1>Article not found</h1>
              <p>
                This article may no longer be available.
              </p>
            </>
          )}

          {!loading && article && content && (
            <article
              lang={article.language || 'en'}
              dir={
                ['ar', 'he', 'fa', 'ur'].includes(
                  article.language
                )
                  ? 'rtl'
                  : undefined
              }
            >
              <div className="post-heading">
                <p className="section-label">
                  FORMA RESEARCH
                </p>

                <h1>{article.title}</h1>

                <p className="article-meta">
                  {formatDate(article.published)}
                  {' · '}
                  {article.read_time} min read
                </p>

                <div className="hero-rule" />
              </div>

              {content.takeaways && (
                <div
                  className="article-body article-takeaways"
                  dangerouslySetInnerHTML={{
                    __html: content.takeaways,
                  }}
                />
              )}

              {content.headings.length > 0 && (
                <nav
                  className="article-toc"
                  aria-label="Table of contents"
                >
                  <h2>Table of contents</h2>

                  <ol>
                    {content.headings.map((heading) => (
                      <li key={heading.id}>
                        <a href={`#${heading.id}`}>
                          {heading.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              <div
                className="article-body"
                dangerouslySetInnerHTML={{
                  __html: content.body,
                }}
              />

              <div className="article-end">
                <p className="section-label">
                  EXPLORE THE COLLECTIONS
                </p>

                <div className="article-collections">
                  <Link to="/move">◇ MOVE</Link>
                  <Link to="/restore">◯ RESTORE</Link>
                  <Link to="/refresh">✳ REFRESH</Link>
                </div>

                <Link
                  className="research-back"
                  to="/blog"
                >
                  ← Return to the research library
                </Link>
              </div>
            </article>
          )}
        </div>
      </main>
    </div>
  )
}

export default BlogPost