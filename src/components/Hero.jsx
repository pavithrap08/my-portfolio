import { profile } from '../data/profile'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="eyebrow reveal">Hello, I'm</p>
        <h1 className="reveal">{profile.name}</h1>
        <h2 className="hero-role reveal">
          <span className="gradient-text">{profile.role}</span>
        </h2>
        <p className="hero-tagline reveal">{profile.tagline}</p>
        <div className="hero-cta reveal">
          <a href="#projects" className="btn btn-primary">View my work</a>
          <a href="#contact" className="btn btn-ghost">Get in touch</a>
        </div>
        <ul className="hero-socials reveal">
          {profile.socials.map((s) => (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noreferrer">{s.name}</a>
            </li>
          ))}
        </ul>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down"><span /></a>
    </section>
  )
}
