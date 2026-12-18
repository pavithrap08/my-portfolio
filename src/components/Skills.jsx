import { skills } from '../data/profile'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title reveal"><span>02.</span> Skills</h2>
        <div className="skills-grid">
          {skills.map((g) => (
            <div key={g.group} className="card skill-group reveal">
              <h3>{g.group}</h3>
              <ul className="tags">
                {g.items.map((s) => <li key={s} className="tag">{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
