# Figma To-Do

A vibrant, Figma-branded to-do list built with **Next.js (App Router)** and ready to deploy on **Vercel**.

- Add / complete / delete tasks
- Filter by All / Active / Completed
- Clear completed
- Light/dark theme toggle (no flash on load)
- Persists to `localStorage` — no backend needed
- Figma marketing brand: Inter typeface, multi-color logo dots, gradient heading

## Run locally

Requires Node.js 18.18+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

**Option A — Git (recommended):**
1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to https://vercel.com/new, import the repo.
3. Vercel auto-detects Next.js — keep the defaults and click **Deploy**.

**Option B — Vercel CLI:**
```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

No environment variables or build config required.

## Project structure

```
app/
  layout.tsx     Root layout, Inter font, no-flash theme script
  page.tsx       Renders the app
  todo-app.tsx   Client component with all to-do + theme logic
  globals.css    Figma-branded styling + light/dark themes
```
