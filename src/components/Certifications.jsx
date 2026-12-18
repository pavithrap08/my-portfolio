import { certifications } from '../data/profile'
import { ArrowUpRightIcon, AwardIcon } from './Icons'

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span>07.</span> Certifications
        </h2>
        <div className="certs-grid">
          {certifications.map((group) => (
            <article key={group.provider} className="card cert-group reveal">
              <div className="cert-group-head">
                <span className="achievement-icon">
                  <AwardIcon size={17} />
                </span>
                <h3>{group.provider}</h3>
                <span className="cert-count">{group.items.length}</span>
              </div>
              <ul className="cert-list">
                {group.items.map((cert) => (
                  <li key={cert.title} className="cert-item">
                    <div className="cert-item-main">
                      <span className="cert-title">{cert.title}</span>
                      {cert.badge && <span className="cert-badge">{cert.badge}</span>}
                    </div>
                    {cert.url && (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-link"
                        aria-label={`Verify ${cert.title}`}
                      >
                        <span>Verify</span>
                        <ArrowUpRightIcon size={14} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
