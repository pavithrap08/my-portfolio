import { profile } from '../data/profile'
import { DownloadIcon, GitHubIcon, LinkedInIcon, MapPinIcon } from './Icons'

export default function Hero() {
  const base = import.meta.env.BASE_URL
  const resumeHref = profile.resume
    ? base + profile.resume
    : `mailto:${profile.email}?subject=${encodeURIComponent('Resume Request – Pavithra P')}`

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-inner">
          <div className="hero-pill reveal">
            <MapPinIcon size={14} />
            <span>{profile.location}</span>
            <span className="pill-dot" aria-hidden="true" />
            <span>{profile.careerIdentity}</span>
          </div>

          <h1 className="reveal">Hi, I&apos;m {profile.name}.</h1>
          <h2 className="hero-role reveal">
            <span className="gradient-text">{profile.heroRole}</span>
          </h2>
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
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socials.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="LinkedIn profile"
              >
                <LinkedInIcon size={18} />
                <span>LinkedIn</span>
              </a>
            </div>
            <p className="hero-motto">{profile.tagline}</p>
          </div>
        </div>

        <aside className="hero-visual reveal" aria-label="Profile overview">
          <div className="card profile-card">
            <div className="avatar-ring">
              {profile.photo ? (
                <img src={base + profile.photo} alt={profile.name} className="avatar-img" />
              ) : (
                <div className="avatar-initials" role="img" aria-label={`${profile.name} initials avatar`}>
                  <span>{profile.initials}</span>
                </div>
              )}
            </div>
            <div className="profile-card-body">
              <p className="profile-card-name">{profile.name}</p>
              <p className="profile-card-title">{profile.professionalTitle}</p>
              <p className="profile-card-quote">&ldquo;{profile.supportingTagline}&rdquo;</p>
              <ul className="tags small center">
                <li className="tag">AI &amp; ML</li>
                <li className="tag">Full-Stack</li>
                <li className="tag">IoT</li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to About section">
        <span />
      </a>
    </section>
  )
}
