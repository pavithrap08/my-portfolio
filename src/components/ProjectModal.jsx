import { useEffect } from 'react'
import { ArrowUpRightIcon, CloseIcon, GitHubIcon } from './Icons'

export default function ProjectModal({ project, onClose }) {
  const base = import.meta.env.BASE_URL

  useEffect(() => {
    if (!project) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card card">
        {project.image && (
          <div className={`modal-cover ${project.imageFit === 'contain' ? 'contain' : ''}`}>
            <img
              src={base + project.image}
              alt={project.title}
              className={project.imageFit === 'contain' ? 'img-contain' : ''}
              style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            />
          </div>
        )}

        <div className="modal-head">
          <div>
            <div className="modal-badges">
              <span className="project-cat">{project.category}</span>
              {project.period && <span className="cert-date">{project.period}</span>}
              {project.featured && <span className="featured-tag">Featured Project</span>}
            </div>
            <h3 id="project-modal-title">{project.title}</h3>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close project details"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-lead">{project.shortDescription}</p>

          <div className="modal-block">
            <h4>Problem Being Solved</h4>
            <p>{project.problem}</p>
          </div>

          <div className="modal-block">
            <h4>My Contribution</h4>
            <ul className="bullet-list">
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-block">
            <h4>Technology Stack</h4>
            <ul className="tags small">
              {project.tags.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {(project.github || project.live || project.video) && (
          <div className="modal-footer">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <GitHubIcon size={17} />
                <span>View on GitHub</span>
              </a>
            )}
            {project.video && (
              <a
                href={project.video}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                <span>Watch YouTube Demo</span>
                <ArrowUpRightIcon size={16} />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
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
  )
}
