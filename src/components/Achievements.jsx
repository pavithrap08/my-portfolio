import { useCallback, useEffect, useRef, useState } from 'react'
import { achievements, achievementStats, profile } from '../data/profile'
import { ArrowUpRightIcon, AwardIcon, CodeIcon, TrophyIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

const SLIDE_MS = 4500

function formatStat(stat, value) {
  if (stat.staticValue) return stat.staticValue
  const formatted =
    stat.decimals > 0
      ? value.toFixed(stat.decimals)
      : Math.round(value).toLocaleString('en-US')
  return `${stat.prefix || ''}${formatted}${stat.suffix || ''}`
}

function StatCard({ stat, index }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(() =>
    stat.staticValue ? stat.staticValue : formatStat(stat, stat.target)
  )

  useEffect(() => {
    if (stat.staticValue) return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined

    const el = ref.current
    if (!el) return undefined

    let frameId
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        observer.disconnect()

        const duration = 900
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setDisplay(formatStat(stat, stat.target * eased))
          if (progress < 1) {
            frameId = requestAnimationFrame(tick)
          }
        }
        frameId = requestAnimationFrame(tick)
      },
      { threshold: 0.35 }
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [stat])

  return (
    <div ref={ref} className="reveal">
      <SpotlightCard as="article" className="stat-card">
        <span className="stat-index">0{index + 1}</span>
        <strong className="stat-value gradient-text">{display}</strong>
        <span className="stat-label">{stat.label}</span>
        {stat.detail && <span className="stat-detail">{stat.detail}</span>}
      </SpotlightCard>
    </div>
  )
}

export default function Achievements() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const base = import.meta.env.BASE_URL

  const total = achievements.length
  const current = achievements[activeIdx]

  const goNext = useCallback(() => {
    setActiveIdx((i) => (i + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setActiveIdx((i) => (i - 1 + total) % total)
  }, [total])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !playing || hovered) return undefined
    const timer = setInterval(goNext, SLIDE_MS)
    return () => clearInterval(timer)
  }, [goNext, playing, hovered])

  const codingProfiles = [
    { ...profile.socials.skillrack, badge: '#1 Batch · #50 Overall' },
    { ...profile.socials.gfg, badge: '#1 College' },
    { ...profile.socials.leetcode, badge: 'Pavi_08' },
    { ...profile.socials.hackerrank, badge: 'h22104110' },
  ]

  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section-kicker reveal">Verified Milestones</div>
        <h2 className="section-title reveal">
          <span>02.</span> Achievements &amp; Awards
        </h2>

        <div className="stats-grid">
          {achievementStats.map((stat, idx) => (
            <StatCard key={stat.label} stat={stat} index={idx} />
          ))}
        </div>

        <div
          className="award-showcase reveal"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-roledescription="carousel"
          aria-label="Awards and achievements showcase"
        >
          <SpotlightCard as="article" className="award-stage-card">
            <div key={current.id} className="award-slide-anim">
              <div className="award-media">
                {current.image ? (
                  <img
                    src={base + current.image}
                    alt={current.title}
                    className={`award-photo ${current.fit === 'contain' ? 'contain' : ''}`}
                  />
                ) : (
                  <div className="award-visual-stage" aria-hidden="true">
                    <div className="award-visual-rings" />
                    <div className="award-visual-icon">
                      {current.category === 'Academic Honor' ? (
                        <AwardIcon size={34} />
                      ) : (
                        <TrophyIcon size={34} />
                      )}
                    </div>
                    <span className="award-visual-highlight">{current.highlight}</span>
                    <span className="award-visual-org">{current.org}</span>
                  </div>
                )}
                <span className="award-cat-pill">{current.category}</span>
                <span className="award-counter">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
              </div>

              <div className="award-slide-body">
                <div className="award-slide-meta">
                  <span className="cert-badge">{current.highlight}</span>
                  <span className="cert-date">{current.year}</span>
                </div>
                <h3>{current.title}</h3>
                <p className="award-org">{current.org}</p>
                <p className="award-summary">{current.summary}</p>
              </div>
            </div>

            <div className="award-controls">
              <div className="award-progress-dots" role="tablist" aria-label="Select achievement slide">
                {achievements.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    aria-label={`View ${item.title}`}
                    className={`award-dot ${idx === activeIdx ? 'active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    {idx === activeIdx && playing && !hovered && (
                      <span
                        key={`${activeIdx}-${playing}`}
                        className="award-dot-fill"
                        style={{ animationDuration: `${SLIDE_MS}ms` }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="award-nav-btns">
                <button
                  type="button"
                  className="award-ctrl-btn"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                >
                  {playing ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={goPrev}
                  aria-label="Previous achievement"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={goNext}
                  aria-label="Next achievement"
                >
                  →
                </button>
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard className="award-playlist">
            <div className="award-playlist-head">
              <span className="achievement-icon">
                <TrophyIcon size={17} />
              </span>
              <h3>All Highlights</h3>
              <span className="cert-count">{total}</span>
            </div>
            <ul className="award-playlist-items">
              {achievements.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`award-playlist-btn ${idx === activeIdx ? 'active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="award-pl-idx">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="award-pl-text">
                      <strong>{item.title}</strong>
                      <span>{item.org}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        <SpotlightCard className="coding-profiles reveal">
          <div className="coding-profiles-head">
            <CodeIcon size={18} />
            <span>Coding &amp; Problem-Solving Profiles</span>
          </div>
          <div className="coding-profiles-list">
            {codingProfiles.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="profile-chip"
              >
                <span>{item.name}</span>
                {item.badge && <em className="chip-badge">{item.badge}</em>}
                <ArrowUpRightIcon size={14} />
              </a>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  )
}
