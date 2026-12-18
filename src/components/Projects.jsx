import { useState } from 'react'
import { projects } from '../data/projects'

const gradients = [
  'linear-gradient(135deg, #6366f1, #ec4899)',
  'linear-gradient(135deg, #06b6d4, #3b82f6)',
  'linear-gradient(135deg, #f59e0b, #ef4444)',
  'linear-gradient(135deg, #10b981, #06b6d4)',
  'linear-gradient(135deg, #8b5cf6, #06b6d4)',
  'linear-gradient(135deg, #ec4899, #f59e0b)',
]

export default function Projects() {
  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const [active, setActive] = useState('All')
  const list = active === 'All' ? projects : projects.filter((p) => p.category === active)
  const base = import.meta.env.BASE_URL

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title reveal"><span>03.</span> My Work</h2>
        <div className="filters reveal">
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-btn ${active === c ? 'active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {list.map((p) => {
            const i = projects.indexOf(p)
            return (
              <article key={p.title} className="card project-card">
                <div className="project-thumb" style={{ background: gradients[i % gradients.length] }}>
                  {p.image ? <img src={base + p.image} alt={p.title} loading="lazy" /> : <span>{p.title}</span>}
                </div>
                <div className="project-body">
                  <span className="project-cat">{p.category}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <ul className="tags small">
                    {p.tags.map((t) => <li key={t} className="tag">{t}</li>)}
                  </ul>
                  <div className="project-links">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source code ↗</a>}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
