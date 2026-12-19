import { useMemo, useState } from 'react'
import { allCertificates } from '../data/certificates'
import { profile } from '../data/profile'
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

export default function CertificatePage({ theme, onToggleTheme, onBack, onOpenPalette }) {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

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

  const linkedCount = allCertificates.filter((c) => c.url).length
  const authorityCount = new Set(allCertificates.map((c) => c.authority)).size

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
            <span>Back to Portfolio</span>
          </a>

          <span className="cert-nav-title">Certificate Vault</span>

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
          <div className="section-kicker">Verified Credentials Archive</div>
          <h1 className="cert-page-title">
            All <span className="gradient-text">Certificates</span>
          </h1>
          <p className="cert-page-sub">
            Complete archive of certifications, assessments, and learning milestones earned by{' '}
            {profile.name} across AI, Cloud, Software Development, IoT, and Data Science.
          </p>

          <div className="cert-stats-row">
            <div className="card cert-mini-stat">
              <strong className="gradient-text">{allCertificates.length}</strong>
              <span>Total Credentials</span>
            </div>
            <div className="card cert-mini-stat">
              <strong className="gradient-text">{linkedCount}</strong>
              <span>Direct Certificate Links</span>
            </div>
            <div className="card cert-mini-stat">
              <strong className="gradient-text">{authorityCount}</strong>
              <span>Issuing Platforms</span>
            </div>
          </div>
        </div>

        <div className="cert-controls card">
          <div className="cert-search-wrap">
            <span className="cmd-prompt">&gt;_</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, Oracle, NPTEL, IBM, HackerRank, AI, IoT..."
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

        <p className="cert-results-count">
          Showing <strong>{filtered.length}</strong> of {allCertificates.length} certificates
        </p>

        {filtered.length === 0 ? (
          <div className="card cert-empty">
            <p>No certificates matched &ldquo;{query}&rdquo;. Try another keyword or clear filters.</p>
          </div>
        ) : (
          <div className="cert-vault-grid">
            {filtered.map((cert) => (
              <SpotlightCard
                as="article"
                key={`${cert.name}-${cert.authority}-${cert.date}`}
                className={`cert-vault-card ${cert.featured ? 'featured' : ''}`}
              >
                <div className="cert-vault-top">
                  <span className="achievement-icon">
                    <AwardIcon size={17} />
                  </span>
                  <div className="cert-vault-tags">
                    <span className="cert-authority-pill">{cert.authority}</span>
                    {cert.date && <span className="cert-date">{cert.date}</span>}
                  </div>
                </div>

                <h3>{cert.name}</h3>

                <div className="cert-vault-meta">
                  <span className="tag">{cert.category}</span>
                  {cert.badge && <span className="cert-badge">{cert.badge}</span>}
                </div>

                {cert.url && (
                  <div className="cert-vault-footer">
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pill-action cert-view-btn"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRightIcon size={15} />
                    </a>
                  </div>
                )}
              </SpotlightCard>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
