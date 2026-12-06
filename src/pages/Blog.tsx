import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getArticles, formatDate } from '../services/heycatch'
import type { Article } from '../services/heycatch'
import '../blog.css'

function Blog() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    let active = true

    getArticles()
      .then((data) => {
        if (active) setArticles(data)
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
  }, [])

  return (
    <div className="site-shell">
      <title>Planning & Research | FORMA</title>

      <meta
        name="description"
        content="Explore FORMA's research and planning guides for private residential wellness."
      />

      <link
        rel="canonical"
        href="https://www.formaprivatewellness.com/blog"
      />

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
        <section className="research-hero">
          <p className="section-label">
            THE FORMA RESOURCE
          </p>

          <h1>Planning & Research</h1>

          <div className="hero-rule" />

          <p className="research-intro">
            An informed approach to private wellness.
          </p>

          <p className="research-description">
            Considered guidance for the selection,
            planning and integration of exceptional
            wellness spaces within the home.
          </p>
        </section>

        <section className="research-library">
          <p className="section-label">
            THE RESEARCH LIBRARY
          </p>

          <h2>Research & Guides</h2>

          {loading && <p>Loading the library...</p>}

          {error && (
            <p>
              Our research library is temporarily unavailable.
              Please check back shortly.
            </p>
          )}

          {!loading && !error && articles.length === 0 && (
            <p>Our first research articles are coming soon.</p>
          )}

          <div className="research-articles">
            {articles.map((article) => (
              <Link
                className="research-article"
                key={article.id}
                to={`/blog/${article.slug}`}
              >
                <div>
                  <p className="article-meta">
                    {formatDate(article.published)}
                    {' · '}
                    {article.read_time} min read
                  </p>

                  <h3>{article.title}</h3>
                </div>

                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Blog