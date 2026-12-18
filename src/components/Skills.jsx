import { useState } from 'react'
import { skills } from '../data/profile'
import SpotlightCard from './SpotlightCard'

const levelClass = {
  'Working Knowledge': 'level-working',
  'Familiar with': 'level-familiar',
  Exploring: 'level-exploring',
}

const LEVELS = ['All', 'Working Knowledge', 'Familiar with', 'Exploring']

export default function Skills() {
  const [selectedLevel, setSelectedLevel] = useState('All')
  const visibleGroups =
    selectedLevel === 'All' ? skills : skills.filter((g) => g.level === selectedLevel)

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-kicker reveal">Stack &amp; Craft</div>
        <div className="section-header-row reveal">
          <h2 className="section-title">
            <span>03.</span> Technical Skills
          </h2>
          <div className="filters compact" role="tablist" aria-label="Filter skills by familiarity">
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                role="tab"
                aria-selected={selectedLevel === lvl}
                className={`filter-btn ${selectedLevel === lvl ? 'active' : ''}`}
                onClick={() => setSelectedLevel(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="skills-grid">
          {visibleGroups.map((group) => (
            <SpotlightCard as="article" key={group.group} className="skill-group">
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
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  )
}
