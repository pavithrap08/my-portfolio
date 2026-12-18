import { profile } from '../data/profile'

const year = new Date().getFullYear()

export default function Contact() {
  const base = import.meta.env.BASE_URL
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner reveal">
        <h2 className="section-title center"><span>05.</span> Get In Touch</h2>
        <p>
          I'm currently open to new opportunities and collaborations. Whether you have a
          question, a project idea, or just want to say hi — my inbox is always open!
        </p>
        <div className="hero-cta center">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">Say hello</a>
          {profile.resume && (
            <a href={base + profile.resume} className="btn btn-ghost" target="_blank" rel="noreferrer">
              Download resume
            </a>
          )}
        </div>
        <ul className="hero-socials center">
          {profile.socials.map((s) => (
            <li key={s.name}><a href={s.url} target="_blank" rel="noreferrer">{s.name}</a></li>
          ))}
        </ul>
      </div>
      <footer className="footer">
        © {year} {profile.name}. Built with React &amp; Vite.
      </footer>
    </section>
  )
}
