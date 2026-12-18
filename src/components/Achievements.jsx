import { useEffect, useRef, useState } from 'react'
import { achievements, achievementStats, profile } from '../data/profile'
import { ArrowUpRightIcon, AwardIcon, CodeIcon, TrophyIcon } from './Icons'

function formatStat(stat, value) {
  if (stat.staticValue) return stat.staticValue
  const formatted =
    stat.decimals > 0
      ? value.toFixed(stat.decimals)
      : Math.round(value).toLocaleString('en-US')
  return `${stat.prefix || ''}${formatted}${stat.suffix || ''}`
}

function StatCard({ stat }) {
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
    <article ref={ref} className="card stat-card reveal">
      <strong className="stat-value gradient-text">{display}</strong>
      <span className="stat-label">{stat.label}</span>
      {stat.detail && <span className="stat-detail">{stat.detail}</span>}
    </article>
  )
}

export default function Achievements() {
  const codingProfiles = [
    profile.socials.leetcode,
    profile.socials.gfg,
    profile.socials.hackerrank,
    profile.socials.skillrack,
  ]

  return (
    <section id="achievements" className="section">
      <div className="container">
        <h2 className="section-title reveal">
          <span>02.</span> Achievements &amp; Highlights
        </h2>

        <div className="stats-grid">
          {achievementStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>

        <div className="achievements-grid">
          {achievements.map((group, idx) => (
            <article key={group.group} className="card achievement-group reveal">
              <div className="achievement-group-head">
                <span className="achievement-icon">
                  {idx === 0 ? <AwardIcon size={18} /> : <TrophyIcon size={18} />}
                </span>
                <h3>{group.group}</h3>
              </div>
              <ul className="achievement-list">
                {group.items.map((item) => (
                  <li key={item.title} className="achievement-item">
                    <strong>{item.title}</strong>
                    <span>{item.meta}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="card coding-profiles reveal">
          <div className="coding-profiles-head">
            <CodeIcon size={18} />
            <span>Coding &amp; Problem-Solving Profiles</span>
          </div>
          <div className="coding-profiles-list">
            {codingProfiles.map((item) =>
              item.url ? (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="profile-chip"
                >
                  <span>{item.name}</span>
                  <ArrowUpRightIcon size={14} />
                </a>
              ) : (
                <span key={item.name} className="profile-chip static">
                  <span>
                    {item.name}: <strong>{item.handle}</strong>
                  </span>
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
