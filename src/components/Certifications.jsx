import { useState } from 'react'
import { allCertificates } from '../data/certificates'
import { certifications } from '../data/profile'
import { ArrowUpRightIcon, AwardIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

export default function Certifications({ onOpenCertificates }) {
  const providers = ['All', ...certifications.map((c) => c.provider)]
  const [active, setActive] = useState('All')
  const visible =
    active === 'All' ? certifications : certifications.filter((c) => c.provider === active)
  const certRoute = `${import.meta.env.BASE_URL.replace(/\/+$/, '')}/certificate`

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-kicker reveal">Continuous Learning</div>
        <div className="section-header-row reveal">
          <h2 className="section-title">
            <span>07.</span> Certifications
          </h2>
          <div className="filters compact" role="tablist" aria-label="Filter certifications by provider">
            {providers.map((p) => (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={active === p}
                className={`filter-btn ${active === p ? 'active' : ''}`}
                onClick={() => setActive(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="certs-grid">
          {visible.map((group) => (
            <SpotlightCard as="article" key={group.provider} className="cert-group">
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
                      <div className="cert-sub-row">
                        {cert.issuer && <span className="cert-meta">{cert.issuer}</span>}
                        {cert.date && <span className="cert-date">{cert.date}</span>}
                        {cert.badge && <span className="cert-badge">{cert.badge}</span>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          ))}
        </div>

        <div className="cert-cta-bar reveal">
          <p>
            Want to browse or open every individual credential? Explore the full archive of{' '}
            <strong>{allCertificates.length} certificates</strong> with direct links.
          </p>
          <a
            href={certRoute}
            className="btn btn-primary"
            onClick={(e) => {
              e.preventDefault()
              onOpenCertificates()
            }}
          >
            <span>View All Certificates</span>
            <ArrowUpRightIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
