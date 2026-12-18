import { useEffect, useState } from 'react'
import { projects } from '../data/projects'
import { ArrowUpRightIcon, CloseIcon, GitHubIcon, ProjectVisual } from './Icons'

const gradients = [
  'linear-gradient(135deg, #2563eb, #7c3aed)',
  'linear-gradient(135deg, #1d4ed8, #9333ea)',
  'linear-gradient(135deg, #3b82f6, #6d28d9)',
]

export default function Projects() {
  const categories = ['All', ...new Set(projects.map((p) => p.filterGroup))]
  const [active, setActive] = useState('All')
  const [selected, setSelected] = useState(null)
  const list = active === 'All' ? projects : projects.filter((p) => p.filterGroup === active)
  const base = import.meta.env.BASE_URL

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
        <h2 className="section-title reveal">
          <span>04.</span> Projects
        </h2>

        <div className="filters reveal" role="tablist" aria-label="Filter projects by category">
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

        <div className="projects-grid">
          {list.map((p) => {
            const idx = projects.indexOf(p)
            return (
              <article
                key={p.id}
                className={`card project-card ${p.featured ? 'project-featured' : ''}`}
              >
                <div
                  className="project-thumb"
                  style={{ background: gradients[idx % gradients.length] }}
                >
                  {p.image ? (
                    <img src={base + p.image} alt={p.title} loading="lazy" />
                  ) : (
                    <>
                      <ProjectVisual type={p.visual} />
                      <span className="project-thumb-label">{p.filterGroup}</span>
                    </>
                  )}
                  {p.featured && <span className="featured-pill">Featured Project</span>}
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
                      className="btn-link"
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
              </article>
            )
          })}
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
