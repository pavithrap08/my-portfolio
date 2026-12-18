import { profile } from '../data/profile'
import SpotlightCard from './SpotlightCard'

const JOURNEY_NODES = [
  { step: '01', label: 'ECE & IoT Foundations' },
  { step: '02', label: 'C++, Python & Java' },
  { step: '03', label: 'Full-Stack @ Cognizant' },
  { step: '04', label: 'AI & Generative AI' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-kicker reveal">Story &amp; Direction</div>
        <h2 className="section-title reveal">
          <span>01.</span> About Me
        </h2>

        <SpotlightCard className="about-banner reveal">
          <div className="about-banner-copy">
            <p className="about-banner-motto gradient-text">{profile.tagline}</p>
            <p className="about-banner-sub">{profile.supportingTagline}</p>
          </div>
          <ul className="tags">
            {profile.traits.map((trait) => (
              <li key={trait} className="tag">
                {trait}
              </li>
            ))}
          </ul>
        </SpotlightCard>

        <div className="about-cards">
          {profile.aboutSections.map((sec, idx) => (
            <SpotlightCard
              as="article"
              key={sec.title}
              className={`about-card reveal ${idx === 0 ? 'about-card-wide' : ''}`}
            >
              <div className="about-card-header">
                <span className="about-step">0{idx + 1}</span>
                <h3>{sec.title}</h3>
              </div>

              {idx === 0 && (
                <ol className="journey-rail" aria-label="Technical progression">
                  {JOURNEY_NODES.map((node) => (
                    <li key={node.step} className="journey-node">
                      <span className="journey-idx">{node.step}</span>
                      <span>{node.label}</span>
                    </li>
                  ))}
                </ol>
              )}

              <div className="about-card-body">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
