import { skills } from '../data/profile'

const levelClass = {
  'Working Knowledge': 'level-working',
  'Familiar with': 'level-familiar',
  Exploring: 'level-exploring',
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header-row reveal">
          <h2 className="section-title">
            <span>03.</span> Technical Skills
          </h2>
          <div className="skill-legend" aria-label="Proficiency level guide">
            <span className="level-badge level-working">Working Knowledge</span>
            <span className="level-badge level-familiar">Familiar with</span>
            <span className="level-badge level-exploring">Exploring</span>
          </div>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <article key={group.group} className="card skill-group reveal">
              <div className="skill-group-head">
                <h3>{group.group}</h3>
                <span className={`level-badge ${levelClass[group.level] || ''}`}>
                  {group.level}
                </span>
              </div>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item.name} className="tag skill-tag">
                    <span>{item.name}</span>
                    {item.note && <em className="skill-note">{item.note}</em>}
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
