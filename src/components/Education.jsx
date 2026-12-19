import { education } from '../data/profile'
import { GraduationCapIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-kicker reveal">Academic Foundation</div>
        <h2 className="section-title reveal">
          <span>06.</span> Education
        </h2>
        <ol className="timeline">
          {education.map((item) => (
            <li key={item.institution + item.degree} className="timeline-item reveal">
              <span className="timeline-dot" aria-hidden="true" />
              <SpotlightCard as="article" className="timeline-card">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-location">
                    <GraduationCapIcon size={14} />
                    <span>{item.field}</span>
                  </span>
                </div>
                <h3>{item.institution}</h3>
                <p className="timeline-org">{item.degree}</p>
                <div className="edu-metrics">
                  {item.metrics.map((m) => (
                    <span key={m} className="metric-pill">
                      {m}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
