# Pavithra P — Developer Portfolio

Personal portfolio of **Pavithra P** — Electronics & Communication Engineering graduate passionate about **AI and Software Development**. Built with React + Vite, styled in an **Obsidian Black & Sky Blue** palette with full dark and light mode support.

## Features

- **Interactive Neural-Glass Hero**: Live cursor-reactive neural network canvas, 3D-tilt identity card, interactive developer console (`$ whoami`, `$ focus`, `$ impact`, `$ featured`, `$ vision`), 1-click resume PDF download, and direct links to GitHub, LinkedIn, LeetCode, SkillRack, GeeksforGeeks, and HackerRank.
- **`Ctrl + K` Command Palette**: Instant keyboard/click navigation across sections, projects, `/projects`, `/certificate`, resume download, email copy, and theme switching.
- **Dynamic Awards & Achievements Carousel**: Verified stats (`5,000+` problems solved, `#1` SkillRack 2022–2026 Batch, `#1` GFG College Rank, `Top 1%` NPTEL IoT) plus an auto-switching showcase of 8 real award photos & certificates.
- **Projects & Dedicated `/projects` Showcase**: All 6 projects with real screenshots/hardware builds, GitHub links, YouTube live demos, search & domain filters, and interactive case-study modals.
- **Certifications & Dedicated `/certificate` Vault**: Curated high-impact credentials on the homepage (Oracle OCI AI & Data Science, NPTEL, IBM, Microsoft, HackerRank) plus a searchable directory of all 62 certificates with direct **View Certificate** links.
- **Experience, Education & Skills**: Vertical timelines (Cognizant, Infosys Springboard, Voltech Group, BSNL; B.E. ECE, HSC, SSLC) and honest proficiency-tagged skill cards.

## Scripts

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run lint      # oxlint check
npm run preview   # preview production build
```

## Deploy

- **Vercel (recommended)**: Import `pavithrap08/my-portfolio` on vercel.com (uses `vercel.json` for `/projects` and `/certificate` SPA rewrites; deploys automatically on every push to `main`).
- **GitHub Pages**: Enable **Settings → Pages → Source: GitHub Actions** (uses `.github/workflows/deploy.yml` with `404.html` SPA fallback).
