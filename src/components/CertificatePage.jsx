import { useMemo, useState } from 'react'
import { allCertificates } from '../data/certificates'
import { ArrowUpRightIcon, AwardIcon, MoonIcon, SunIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

const CATEGORIES = [
  'All',
  'Featured',
  'AI & Cloud',
  'Core CS & Coding',
  'IoT & Embedded',
  'Data & Security',
  'Competitions & Soft Skills',
]

const SPOTLIGHT_NAMES = new Set([
  'Oracle Cloud Infrastructure 2025 Certified AI Professional',
  'Oracle Cloud Infrastructure 2025 Certified Data Science Professional',
  'Introduction to Internet of Things',
  'Software Engineer Intern',
])

export default function CertificatePage({ theme, onToggleTheme, onBack, onOpenPalette }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const spotlight = useMemo(
    () => allCertificates.filter((c) => SPOTLIGHT_NAMES.has(c.name)),
    []
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allCertificates.filter((cert) => {
      const matchesCat =
        category === 'All' ||
        (category === 'Featured' ? cert.featured : cert.category === category)
      const matchesQuery =
        !q ||
        cert.name.toLowerCase().includes(q) ||
        cert.authority.toLowerCase().includes(q) ||
        cert.category.toLowerCase().includes(q) ||
        cert.date.toLowerCase().includes(q)
      return matchesCat && matchesQuery
    })
  }, [category, query])

  const showSpotlight = category === 'All' && !query.trim()

  return (
    <div className="cert-page">
      <header className="navbar-wrap scrolled">
        <nav className="nav-dock" aria-label="Certificate page navigation">
          <a
            href={import.meta.env.BASE_URL}
            className="back-link"
            onClick={(e) => {
              e.preventDefault()
              onBack()
            }}
          >
            <span>←</span>
            <span>Back</span>
          </a>

          <span className="cert-nav-title">Certificates</span>

          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={onOpenPalette}
              aria-label="Open command palette"
            >
              <span className="cmd-trigger-text">Quick Jump</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button
              type="button"
              className="icon-btn"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={onToggleTheme}
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </nav>
      </header>

      <main className="container cert-page-main">
        <div className="cert-hero">
          <div className="cert-hero-top">
            <div>
              <div className="section-kicker">Credentials Archive</div>
              <h1 className="cert-page-title">
                All <span className="gradient-text">Certificates</span>
              </h1>
            </div>
            <div className="cert-summary-pills">
              <span className="cert-summary-pill">
                <strong>{allCertificates.length}</strong> Credentials
              </span>
              <span className="cert-summary-pill">
                <strong>{new Set(allCertificates.map((c) => c.authority)).size}</strong> Platforms
              </span>
            </div>
          </div>
        </div>

        {showSpotlight && (
          <section className="cert-spotlight-section" aria-label="Top credentials">
            <h2 className="cert-sub-heading">Top Credentials</h2>
            <div className="cert-spotlight-grid">
              {spotlight.map((cert) => (
                <SpotlightCard as="article" key={cert.name} className="cert-spotlight-card">
                  <div className="cert-spotlight-head">
                    <span className="achievement-icon">
                      <AwardIcon size={17} />
                    </span>
                    <div className="cert-spotlight-meta">
                      <span className="cert-authority-pill">{cert.authority}</span>
                      {cert.badge && <span className="cert-badge">{cert.badge}</span>}
                    </div>
                  </div>
                  <h3>{cert.name}</h3>
                  <div className="cert-spotlight-foot">
                    <span className="cert-date">{cert.date}</span>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-row-btn primary"
                      >
                        <span>View Certificate</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        )}

        <div className="cert-toolbar">
          <div className="cert-search-wrap">
            <span className="cmd-prompt">&gt;_</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Oracle, NPTEL, IBM, HackerRank, AI, IoT..."
              aria-label="Search certificates"
            />
            {query && (
              <button type="button" className="clear-search" onClick={() => setQuery('')}>
                Clear
              </button>
            )}
          </div>

          <div className="filters compact" role="tablist" aria-label="Filter certificates by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`filter-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="cert-list-head">
          <h2 className="cert-sub-heading">
            {category === 'All' ? 'Complete Directory' : category}
          </h2>
          <span className="cert-results-count">
            <strong>{filtered.length}</strong> of {allCertificates.length}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="card cert-empty">
            <p>No certificates matched &ldquo;{query}&rdquo;.</p>
          </div>
        ) : (
          <div className="card cert-directory">
            <ul className="cert-rows">
              {filtered.map((cert, idx) => (
                <li
                  key={`${cert.name}-${cert.authority}-${cert.date}`}
                  className="cert-row"
                >
                  <span className="cert-row-idx">{String(idx + 1).padStart(2, '0')}</span>

                  <div className="cert-row-main">
                    <div className="cert-row-title-wrap">
                      <span className="cert-row-title">{cert.name}</span>
                      {cert.badge && <span className="cert-badge">{cert.badge}</span>}
                    </div>
                    <div className="cert-row-sub">
                      <span className="cert-authority-text">{cert.authority}</span>
                      <span className="cert-sep" aria-hidden="true">·</span>
                      <span>{cert.category}</span>
                      {cert.date && (
                        <>
                          <span className="cert-sep" aria-hidden="true">·</span>
                          <span className="cert-date">{cert.date}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="cert-row-action">
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-row-btn"
                      >
                        <span>View Certificate</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    ) : (
                      <span className="cert-no-link">Offline</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  )
}
