import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { CodeIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MapPinIcon } from './Icons'
import InteractiveTerminal from './InteractiveTerminal'
import NeuralCanvas from './NeuralCanvas'
import SpotlightCard from './SpotlightCard'

const FOCUS_ROLES = [
  'Aspiring AI Engineer',
  'Software Developer',
  'ECE Graduate & IoT Builder',
  'Problem Solver (4,500+ Solved)',
]

const MARQUEE_ITEMS = [
  'AI & Machine Learning',
  'Java Spring Boot',
  'Angular & TypeScript',
  '4,500+ Coding Problems Solved',
  'Top 1% NPTEL IoT',
  'Voice Accessibility',
  'ESP32 & Embedded Systems',
  'Build for a Cause. Innovate with Purpose.',
]

export default function Hero() {
  const base = import.meta.env.BASE_URL
  const [roleIdx, setRoleIdx] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return undefined
    const timer = setInterval(() => {
      setRoleIdx((i) => (i + 1) % FOCUS_ROLES.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const resumeHref = profile.resume
    ? base + profile.resume
    : `mailto:${profile.email}?subject=${encodeURIComponent('Resume Request – Pavithra P')}`

  return (
    <>
      <section id="top" className="hero">
        <NeuralCanvas />
        <div className="hero-ambient" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-inner">
            <div className="hero-status-row reveal">
              <div className="hero-pill">
                <span className="status-pulse" aria-hidden="true" />
                <span>{profile.careerIdentity}</span>
              </div>
              <div className="hero-pill muted">
                <MapPinIcon size={14} />
                <span>{profile.location}</span>
              </div>
            </div>

            <h1 className="hero-title reveal">
              Hi, I&apos;m <span className="gradient-text">{profile.name}.</span>
            </h1>

            <div className="hero-role-row reveal">
              <h2 className="hero-role">{profile.heroRole}</h2>
              <span key={roleIdx} className="role-ticker">
                {FOCUS_ROLES[roleIdx]}
              </span>
            </div>

            <p className="hero-headline reveal">&ldquo;{profile.heroHeadline}&rdquo;</p>
            <p className="hero-tagline reveal">{profile.heroIntro}</p>

            <div className="hero-cta reveal">
              <a href="#projects" className="btn btn-primary">
                View My Projects
              </a>
              <a
                href={resumeHref}
                className="btn btn-ghost"
                download={profile.resume ? 'Pavithra_P_Resume.pdf' : undefined}
                title={
                  profile.resume
                    ? 'Download Pavithra P Resume (PDF)'
                    : 'Request resume via email'
                }
              >
                <DownloadIcon size={17} />
                <span>Download Resume</span>
              </a>
              <a href="#contact" className="btn btn-ghost">
                Let&apos;s Connect
              </a>
            </div>

            <div className="hero-footer-row reveal">
              <div className="hero-social-icons">
                <a
                  href={profile.socials.github.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  aria-label="GitHub profile"
                >
                  <GitHubIcon size={17} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.socials.linkedin.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  aria-label="LinkedIn profile"
                >
                  <LinkedInIcon size={17} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.socials.leetcode.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  aria-label="LeetCode profile"
                >
                  <CodeIcon size={16} />
                  <span>LeetCode</span>
                </a>
                <a
                  href={profile.socials.skillrack.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  aria-label="SkillRack profile"
                >
                  <CodeIcon size={16} />
                  <span>SkillRack</span>
                </a>
                <a
                  href={profile.socials.gfg.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  aria-label="GeeksforGeeks profile"
                >
                  <CodeIcon size={16} />
                  <span>GeeksforGeeks</span>
                </a>
                <a
                  href={profile.socials.hackerrank.url}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                  aria-label="HackerRank profile"
                >
                  <CodeIcon size={16} />
                  <span>HackerRank</span>
                </a>
              </div>
              <p className="hero-motto">{profile.tagline}</p>
            </div>
          </div>

          <aside className="hero-stack reveal" aria-label="Interactive identity showcase">
            <SpotlightCard tilt className="profile-card holo-card">
              <div className="profile-top">
                {profile.photo && (
                  <div className="avatar-frame">
                    <img
                      src={base + profile.photo}
                      alt={`Illustrated line-art character avatar of ${profile.name}`}
                      className="avatar-art"
                    />
                  </div>
                )}
                <div className="profile-id-meta">
                  <span className="id-chip">ECE &apos;26 · CGPA 8.79</span>
                  <p className="profile-card-name">{profile.name}</p>
                  <p className="profile-card-title">{profile.professionalTitle}</p>
                </div>
              </div>

              <p className="profile-card-quote">&ldquo;{profile.supportingTagline}&rdquo;</p>

              <div className="profile-mini-metrics">
                <div>
                  <strong className="gradient-text">4,500+</strong>
                  <span>Problems</span>
                </div>
                <div>
                  <strong className="gradient-text">#50</strong>
                  <span>SkillRack</span>
                </div>
                <div>
                  <strong className="gradient-text">Top 1%</strong>
                  <span>NPTEL IoT</span>
                </div>
              </div>
            </SpotlightCard>

            <InteractiveTerminal />
          </aside>
        </div>
      </section>

      <div className="marquee-strip" aria-label="Core areas and highlights">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-item">
              <span className="marquee-star" aria-hidden="true">✦</span>
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
