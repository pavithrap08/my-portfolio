import { useEffect, useState } from 'react'
import { projects } from '../data/projects'
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

function ProjectStage({ type }) {
  if (type === 'accessibility') {
    return (
      <div className="stage stage-voice" aria-hidden="true">
        <div className="stage-chip-row">
          <span className="stage-chip">Web Speech API</span>
          <span className="stage-chip">Adaptive ML</span>
          <span className="stage-chip">LLM Tutoring</span>
        </div>
        <div className="voice-bars">
          {[32, 64, 46, 86, 54, 96, 70, 42, 82, 58, 90, 44, 66, 36].map((h, i) => (
            <span
              key={i}
              className="voice-bar"
              style={{ '--h': `${h}%`, '--delay': `${i * 0.11}s` }}
            />
          ))}
        </div>
        <div className="stage-caption">
          <span className="stage-dot" />
          <span>Voice-navigated inclusive learning experience</span>
        </div>
      </div>
    )
  }

  if (type === 'iot-ai') {
    return (
      <div className="stage stage-iot" aria-hidden="true">
        <div className="stage-chip-row">
          <span className="stage-chip">ESP32</span>
          <span className="stage-chip">MAX30102</span>
          <span className="stage-chip">MPU6050</span>
        </div>
        <svg className="telemetry-svg" viewBox="0 0 280 72" fill="none">
          <path
            className="telemetry-path"
            d="M4 44 H54 L66 18 L78 58 L92 32 L106 44 H164 L176 14 L190 60 L204 34 L216 44 H276"
            stroke="url(#pulseGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="pulseGrad" x1="0" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38bdf8" />
              <stop offset="0.5" stopColor="#ffffff" />
              <stop offset="1" stopColor="#bae6fd" />
            </linearGradient>
          </defs>
        </svg>
        <div className="stage-caption">
          <span className="stage-dot" />
          <span>Random Forest &amp; Isolation Forest hazard monitoring</span>
        </div>
      </div>
    )
  }

  return (
    <div className="stage stage-arch" aria-hidden="true">
      <div className="arch-flow">
        <span className="arch-node">Angular UI</span>
        <span className="arch-link" />
        <span className="arch-node">Spring Boot</span>
        <span className="arch-link" />
        <span className="arch-node">JPA · SQL</span>
      </div>
      <div className="stage-caption">
        <span className="stage-dot" />
        <span>Crop Planning &amp; Season Management REST APIs</span>
      </div>
    </div>
  )
}

export default function Projects() {
  const categories = ['All', ...new Set(projects.map((p) => p.filterGroup))]
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)
  const list = active === 'All' ? projects : projects.filter((p) => p.filterGroup === active)
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    const onOpenProject = (e) => {
      const found = projects.find((p) => p.id === e.detail)
      if (found) setSelected(found)
    }
    window.addEventListener('open-project', onOpenProject)
    return () => window.removeEventListener('open-project', onOpenProject)
  }, [])

  useEffect(() => {
    if (!selected) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selected])

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-kicker reveal">Selected Works</div>
        <div className="section-header-row reveal">
          <h2 className="section-title">
            <span>04.</span> Projects
          </h2>
          <div className="filters compact" role="tablist" aria-label="Filter projects by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active === c}
                className={`filter-btn ${active === c ? 'active' : ''}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {list.map((p) => (
            <SpotlightCard
              as="article"
              key={p.id}
              className={`project-card ${p.featured ? 'project-featured' : ''}`}
            >
              <div className={`project-thumb thumb-${p.visual}`}>
                {p.image ? (
                  <img src={base + p.image} alt={p.title} loading="lazy" />
                ) : (
                  <ProjectStage type={p.visual} />
                )}
                {p.featured && <span className="featured-pill">★ Featured Project</span>}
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
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null)
          }}
        >
          <div className="modal-card card">
            <div className="modal-head">
              <div>
                <div className="modal-badges">
                  <span className="project-cat">{selected.category}</span>
                  {selected.featured && <span className="featured-tag">Featured Project</span>}
                </div>
                <h3 id="project-modal-title">{selected.title}</h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="modal-body">
              <p className="modal-lead">{selected.shortDescription}</p>

              <div className="modal-block">
                <h4>Problem Being Solved</h4>
                <p>{selected.problem}</p>
              </div>

              <div className="modal-block">
                <h4>My Contribution</h4>
                <ul className="bullet-list">
                  {selected.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-block">
                <h4>Technology Stack</h4>
                <ul className="tags small">
                  {selected.tags.map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {(selected.github || selected.live) && (
              <div className="modal-footer">
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost"
                  >
                    <GitHubIcon size={17} />
                    <span>View on GitHub</span>
                  </a>
                )}
                {selected.live && (
                  <a
                    href={selected.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRightIcon size={16} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
