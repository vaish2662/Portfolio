# Dev Portfolio — Vue 3 + Vite

A single-page portfolio/résumé site built with Vue 3 and Vite, styled as an
editor/terminal to reflect a multi-framework, agentic-development workflow
(Vue, Angular, Nuxt, React + Claude Code).

## 1. Personalize

Everything on the site is driven from one file:

```
src/data/portfolio.js
```

Edit your name, tagline, email, socials, skills, projects and experience
there. No other file needs to change for content updates.

Optional: drop your résumé PDF into `public/resume.pdf` (the "Download résumé"
button already points at `/resume.pdf`).

## 2. Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

Build a production bundle:

```bash
npm run build   # outputs to dist/
npm run preview # serve the build locally to sanity-check
```

## 3. Deploy on Render

**Option A — render.yaml (recommended)**
This repo includes a `render.yaml`. In Render:
1. Push this project to a GitHub/GitLab repo.
2. In Render, click **New → Blueprint**, connect the repo. Render will read
   `render.yaml` and configure the static site automatically.
3. Click **Apply** — Render runs `npm install && npm run build` and serves
   the `dist/` folder.

**Option B — manual static site**
1. Push the project to a repo.
2. In Render: **New → Static Site**, connect the repo.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`
5. Add a rewrite rule `/*` → `/index.html` (for client-side routing safety,
   even though this is a single page) under **Redirects/Rewrites**.
6. Deploy.

Every push to your main branch will auto-redeploy.

## Structure

```
src/
  data/portfolio.js   ← edit this for content
  components/          ← Hero, About, Skills, Projects, Experience, Contact, TabBar, Footer
  style.css            ← design tokens (colors, type, spacing)
  App.vue
public/
  resume.pdf           ← add your résumé here (optional)
render.yaml             ← Render blueprint
```

## Notes

- No routing library is used (single scrolling page with anchor nav) — keeps
  the Render static-site setup trivially simple.
- Colors, fonts and spacing are centralized as CSS variables in `src/style.css`
  if you want to restyle.
- Respects `prefers-reduced-motion`.
