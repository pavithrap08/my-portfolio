import { useEffect, useState } from 'react'
import { projects } from '../data/projects'
import GitHubPulse from './GitHubPulse'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'
import ProjectModal from './ProjectModal'
import SpotlightCard from './SpotlightCard'

export default function Projects({ onOpenProjects }) {
  const homeProjects = projects.filter((p) => p.showOnHome)
  const [selected, setSelected] = useState(null)
  const base = import.meta.env.BASE_URL
  const projectsRoute = `${base.replace(/\/+$/, '')}/projects`

  useEffect(() => {
    const onOpenProject = (e) => {
      const found = projects.find((p) => p.id === e.detail)
      if (found) setSelected(found)
    }
    window.addEventListener('open-project', onOpenProject)
    return () => window.removeEventListener('open-project', onOpenProject)
  }, [])

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-kicker reveal">Selected Works</div>
        <h2 className="section-title reveal">
          <span>04.</span> Projects
        </h2>

        <div className="projects-grid">
          {homeProjects.map((p) => (
            <SpotlightCard
              as="article"
              key={p.id}
              className={`project-card ${p.featured ? 'project-featured' : ''}`}
            >
              <div className={`project-thumb ${p.imageFit === 'contain' ? 'thumb-contain' : ''}`}>
                <img
                  src={base + p.image}
                  alt={p.title}
                  loading="lazy"
                  className={p.imageFit === 'contain' ? 'img-contain' : ''}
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

        <div className="cert-more-wrap reveal">
          <a
            href={projectsRoute}
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              onOpenProjects()
            }}
          >
            <span>View All Projects</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>

        <GitHubPulse />
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
