import { experience } from '../data/profile'
import { MapPinIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-kicker reveal">Industry &amp; Internships</div>
        <h2 className="section-title reveal">
          <span>05.</span> Experience
        </h2>
        <ol className="timeline">
          {experience.map((item) => (
            <li key={item.company + item.role} className="timeline-item reveal">
              <span className="timeline-dot" aria-hidden="true" />
              <SpotlightCard as="article" className="timeline-card">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  {item.location && (
                    <span className="timeline-location">
                      <MapPinIcon size={13} />
                      <span>{item.location}</span>
                    </span>
                  )}
                </div>
                <div className="timeline-title-row">
                  <h3>{item.role}</h3>
                  {item.type && <span className="timeline-type">{item.type}</span>}
                </div>
                <p className="timeline-org">{item.company}</p>
                <p className="timeline-desc">{item.description}</p>
                {item.highlights.length > 0 && (
                  <ul className="bullet-list timeline-bullets">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {item.skills?.length > 0 && (
                  <ul className="tags small timeline-tags">
                    {item.skills.map((skill) => (
                      <li key={skill} className="tag">
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </SpotlightCard>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
