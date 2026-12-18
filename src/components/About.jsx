import { profile } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span>01.</span> About Me
        </h2>

        <div className="about-banner card reveal">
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
        </div>

        <div className="about-cards">
          {profile.aboutSections.map((sec, idx) => (
            <article
              key={sec.title}
              className={`card about-card reveal ${idx === 0 ? 'about-card-wide' : ''}`}
            >
              <div className="about-card-header">
                <span className="about-step">0{idx + 1}</span>
                <h3>{sec.title}</h3>
              </div>
              <div className="about-card-body">
                {sec.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
