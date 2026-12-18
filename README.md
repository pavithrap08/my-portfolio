# My Portfolio

A fast, responsive personal portfolio built with **React + Vite**. Includes dark/light theme, scroll animations, filterable projects and a timeline.

## ✏️ Customize

All content lives in two files — no need to touch components:

- `src/data/profile.js` — name, role, bio, socials, skills, experience
- `src/data/projects.js` — your works (title, description, tags, links, image)

Put images in `public/` (e.g. `public/projects/app.png` → `image: 'projects/app.png'`) and your resume at `public/resume.pdf`.
Also update the `<title>` and meta tags in `index.html`.

## 🚀 Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview   # preview the build
```

## 📦 Push to GitHub

```bash
git remote add origin https://github.com/<username>/my-portfolio.git
git push -u origin main
```

## 🌐 Deploy

**Vercel (recommended):** vercel.com → Add New Project → import this repo → Deploy. Vite is auto-detected; every push to `main` redeploys.

**GitHub Pages:** repo Settings → Pages → Source: **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`. Site URL: `https://<username>.github.io/my-portfolio/`.
