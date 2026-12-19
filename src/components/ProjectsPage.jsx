import { useEffect, useMemo, useState } from 'react'
import { projects } from '../data/projects'
import { ArrowUpRightIcon, GitHubIcon, MoonIcon, SunIcon } from './Icons'
import ProjectModal from './ProjectModal'
import SpotlightCard from './SpotlightCard'

export default function ProjectsPage({ theme, onToggleTheme, onBack, onOpenPalette }) {
  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.filterGroup))], [])
  const [active, setActive] = useState('All')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    const onOpenProject = (e) => {
      const found = projects.find((p) => p.id === e.detail)
      if (found) setSelected(found)
    }
    window.addEventListener('open-project', onOpenProject)
    return () => window.removeEventListener('open-project', onOpenProject)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter((p) => {
      const matchesCat = active === 'All' || p.filterGroup === active
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [active, query])

  return (
    <div className="cert-page">
      <header className="navbar-wrap scrolled">
        <nav className="nav-dock" aria-label="Projects page navigation">
          <a
            href={base}
            className="back-link"
            onClick={(e) => {
              e.preventDefault()
              onBack()
            }}
          >
            <span>←</span>
            <span>Back</span>
          </a>

          <span className="cert-nav-title">Projects</span>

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
              <div className="section-kicker">Complete Portfolio</div>
              <h1 className="cert-page-title">
                All <span className="gradient-text">Projects</span>
              </h1>
            </div>
            <div className="cert-summary-pills">
              <span className="cert-summary-pill">
                <strong>{projects.length}</strong> Projects
              </span>
              <span className="cert-summary-pill">
                <strong>{categories.length - 1}</strong> Domains
              </span>
            </div>
          </div>
        </div>

        <div className="cert-toolbar">
          <div className="cert-search-wrap">
            <span className="cmd-prompt">&gt;_</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search AI, Spring Boot, Angular, ESP32, Arduino, IoT..."
              aria-label="Search projects"
            />
            {query && (
              <button type="button" className="clear-search" onClick={() => setQuery('')}>
                Clear
              </button>
            )}
          </div>

          <div className="filters compact" role="tablist" aria-label="Filter projects by domain">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                className={`filter-btn ${active === cat ? 'active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="cert-list-head">
          <h2 className="cert-sub-heading">{active === 'All' ? 'All Builds' : active}</h2>
          <span className="cert-results-count">
            <strong>{filtered.length}</strong> of {projects.length}
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="card cert-empty">
            <p>No projects matched &ldquo;{query}&rdquo;.</p>
          </div>
        ) : (
          <div className="projects-grid">
            {filtered.map((p) => (
              <SpotlightCard
                as="article"
                key={p.id}
                className={`project-card ${p.featured && active === 'All' && !query.trim() ? 'project-featured' : ''}`}
              >
                <div className={`project-thumb ${p.imageFit === 'contain' ? 'thumb-contain' : ''}`}>
                  <img
                    src={base + p.image}
                    alt={p.title}
                    loading="lazy"
                    className={p.imageFit === 'contain' ? 'img-contain' : ''}
                    style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
                  />
                  {p.featured && <span className="featured-pill">★ Featured Project</span>}
                  {p.period && <span className="project-period-pill">{p.period}</span>}
                </div>

                <div className="project-body">
                  <span className="project-cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p className="project-desc">{p.shortDescription}</p>

                  <div className="project-problem">
                    <strong>Problem:</strong> {p.problem}
                  </div>

                  <ul className="tags small">
                    {p.tags.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="project-actions">
                    <button
                      type="button"
                      className="btn-pill-action"
                      onClick={() => setSelected(p)}
                    >
                      <span>View Details</span>
                      <ArrowUpRightIcon size={15} />
                    </button>
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-link subtle"
                      >
                        <GitHubIcon size={15} />
                        <span>GitHub</span>
                      </a>
                    )}
                    {p.video && (
                      <a
                        href={p.video}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-link subtle"
                      >
                        <span>Watch Demo</span>
                        <ArrowUpRightIcon size={15} />
                      </a>
                    )}
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-link subtle"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRightIcon size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </main>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
