# Pavithra P — Developer Portfolio

Personal portfolio of **Pavithra P** — Electronics & Communication Engineering graduate passionate about **AI and Software Development**. Built with React + Vite, styled with a blue and purple palette, and supporting both dark and light themes.

## Highlights

- **Hero & Branding**: Introduction, role identity, CTAs (*View My Projects*, *Download Resume*, *Let's Connect*), GitHub & LinkedIn links, and initials-based avatar card.
- **About Me**: Structured into *My Journey*, *What I Explore*, and *What Drives Me*.
- **Achievements & Highlights**: Animated stat cards (5,000+ problems solved across platforms, #50 SkillRack rank, 8.79/10 CGPA, Top 1% NPTEL IoT), awards, hackathons, and coding profiles.
- **Technical Skills**: Categorized badges with honest proficiency labels (*Working Knowledge*, *Familiar with*, *Exploring*).
- **Projects**: Filterable cards featuring **Beyond Limits – Education for All** (Featured), Industrial Safety AI/IoT system, and **AgriLink**, each with an interactive *View Details* modal.
- **Experience, Education & Certifications**: Vertical timelines and grouped certification cards.
- **Contact**: Direct `mailto:` link, one-click email copy, and social links.

## Updating Content & Assets

- `src/data/profile.js` — profile info, bio, achievements, skills, experience, education, certifications.
- `src/data/projects.js` — projects, contributions, tags, and links (`github` / `live` buttons appear automatically when URLs are added).
- **Resume PDF**: place at `public/resume.pdf` and set `resume: 'resume.pdf'` in `src/data/profile.js`.
- **Profile Photo**: place at `public/profile.jpg` and set `photo: 'profile.jpg'` in `src/data/profile.js`.

## Scripts

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run lint      # oxlint check
npm run preview   # preview production build
```

## Deploy

- **Vercel**: Import the GitHub repository on vercel.com (Vite is auto-detected; deploys on every push to `main`).
- **GitHub Pages**: Repo **Settings → Pages → Source: GitHub Actions** (uses `.github/workflows/deploy.yml`).
