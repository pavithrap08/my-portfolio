import { experience } from '../data/profile'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title reveal"><span>04.</span> Experience &amp; Education</h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.title + e.org} className="timeline-item reveal">
              <span className="timeline-dot" />
              <div className="card">
                <span className="timeline-period">{e.period}</span>
                <h3>{e.title}</h3>
                <p className="timeline-org">{e.org}</p>
                <p>{e.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
