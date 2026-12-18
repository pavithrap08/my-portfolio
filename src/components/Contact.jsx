import { useState } from 'react'
import { profile } from '../data/profile'
import {
  CheckIcon,
  CodeIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from './Icons'
import SpotlightCard from './SpotlightCard'

const year = new Date().getFullYear()

export default function Contact({ onOpenPalette }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SpotlightCard className="contact-stage reveal">
          <div className="contact-stage-glow" aria-hidden="true" />
          <div className="contact-inner">
            <div className="section-kicker center">Let&apos;s Collaborate</div>
            <h2 className="section-title center">
              <span>08.</span> Contact
            </h2>
            <h3 className="contact-heading">
              Have an idea?{' '}
              <span className="gradient-text">Let&apos;s build something meaningful.</span>
            </h3>
            <p className="contact-text">
              I&apos;m always curious to explore new technologies, collaborate on interesting
              projects, and connect with people who love building innovative solutions.
            </p>

            <div className="contact-email-box">
              <div className="contact-email-info">
                <MailIcon size={18} />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
              <button type="button" className="copy-btn" onClick={copyEmail}>
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className="hero-cta center">
              <a href={`mailto:${profile.email}`} className="btn btn-primary">
                <MailIcon size={17} />
                <span>Send an Email</span>
              </a>
              <a
                href={profile.socials.github.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.socials.leetcode.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <CodeIcon size={17} />
                <span>LeetCode</span>
              </a>
              <a
                href={profile.socials.skillrack.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <CodeIcon size={17} />
                <span>SkillRack</span>
              </a>
              <a
                href={profile.socials.gfg.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <CodeIcon size={17} />
                <span>GeeksforGeeks</span>
              </a>
              <a
                href={profile.socials.hackerrank.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <CodeIcon size={17} />
                <span>HackerRank</span>
              </a>
            </div>

            <p className="contact-location">
              <MapPinIcon size={15} />
              <span>{profile.location}</span>
            </p>
          </div>
        </SpotlightCard>
      </div>

      <footer className="footer">
        <div className="container footer-inner">
          <p>
            © {year} {profile.name} · {profile.tagline}
          </p>
          <button type="button" className="footer-cmd-hint" onClick={onOpenPalette}>
            Press <kbd>Ctrl</kbd> + <kbd>K</kbd> for quick navigation
          </button>
        </div>
      </footer>
    </section>
  )
}
