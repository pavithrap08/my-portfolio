import { profile } from '../data/profile'

export default function About() {
  const base = import.meta.env.BASE_URL
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title reveal"><span>01.</span> About Me</h2>
        <div className="about-grid">
          <div className="about-photo reveal">
            {profile.photo ? (
              <img src={base + profile.photo} alt={profile.name} />
            ) : (
              <div className="photo-placeholder">{profile.initials}</div>
            )}
          </div>
          <div className="about-text reveal">
            {profile.bio.map((p, i) => <p key={i}>{p}</p>)}
            <div className="facts">
              {profile.facts.map((f) => (
                <div key={f.label} className="fact card">
                  <strong className="gradient-text">{f.value}</strong>
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
