import { useState } from 'react'
import { profile } from '../data/profile'

const COMMANDS = {
  whoami: [
    'Pavithra P — Aspiring AI Engineer & Software Developer',
    'B.E. Electronics & Communication Engineering',
    'Location: Chennai, Tamil Nadu, India',
  ],
  focus: [
    'Primary Identity: AI + Software Development',
    'Exploring: Machine Learning & Generative AI',
    'Stack: Java Spring Boot · Angular · Python · C++ · IoT',
  ],
  impact: [
    '• 5,000+ coding problems solved across platforms',
    '• #1 SkillRack (2022–2026 Batch · #50 Overall) & #1 College Rank on GFG',
    '• Top 1% NPTEL IoT (93%), ISTE Best Student 2025 & 2× SheCodes Winner',
  ],
  featured: [
    'Beyond Limits – Education for All',
    'Voice-command navigation + adaptive learning for inclusive education.',
    'Built with React, TypeScript, Web Speech API & ML.',
  ],
  vision: [
    `"${profile.tagline}"`,
    `"${profile.supportingTagline}"`,
  ],
}

const CHIPS = [
  { cmd: 'whoami', label: 'whoami' },
  { cmd: 'focus', label: 'focus' },
  { cmd: 'impact', label: 'impact' },
  { cmd: 'featured', label: 'featured' },
  { cmd: 'vision', label: 'vision' },
]

export default function InteractiveTerminal() {
  const [activeCmd, setActiveCmd] = useState('whoami')
  const lines = COMMANDS[activeCmd]

  return (
    <div className="dev-terminal card" aria-label="Interactive developer profile console">
      <div className="terminal-bar">
        <div className="terminal-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="terminal-title">pavithra@ai-dev ~ % {activeCmd}</span>
        <span className="terminal-live">interactive</span>
      </div>

      <div className="terminal-body">
        <div className="terminal-prompt-line">
          <span className="t-chevron">❯</span>
          <span className="t-cmd">cat {activeCmd}.txt</span>
        </div>
        <div key={activeCmd} className="terminal-output">
          {lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>

      <div className="terminal-chips" role="tablist" aria-label="Console commands">
        {CHIPS.map((c) => (
          <button
            key={c.cmd}
            type="button"
            role="tab"
            aria-selected={activeCmd === c.cmd}
            className={`terminal-chip ${activeCmd === c.cmd ? 'active' : ''}`}
            onClick={() => setActiveCmd(c.cmd)}
          >
            $ {c.label}
          </button>
        ))}
      </div>
    </div>
  )
}
