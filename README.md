# ContentPilot AI — Frontend

React (Vite) client for ContentPilot AI, an AI-powered content generation SaaS. Built for a client showcase demo.

## Tech Stack
- React 19 + Vite
- React Router
- Tailwind CSS v4
- Axios
## Live Link
ai-powered-saas-project.vercel.app

## Design
- **Palette**: white/off-white surfaces, near-black ink, signal-amber accent (`#E8A33D`), teal for positive states
- **Type**: Space Grotesk (display) + IBM Plex Sans (body) + IBM Plex Mono (data/stats)
- **Signature**: the Generate page is styled as a "flight plan" ticket — a perforated divider separates the input form (flight plan) from the AI output (generated content), echoing the "pilot" in ContentPilot

## Setup

```bash
npm install
cp .env.example .env   # point VITE_API_URL at your backend
npm run dev             # http://localhost:5173
```

Make sure the backend (`contentpilot-ai-backend`) is running first — default expected at `http://localhost:5000/api`.

## Pages
- `/login`, `/register` — auth
- `/dashboard` — stats overview
- `/dashboard/generate` — AI content generation (core feature)
- `/dashboard/projects` — project CRUD
- `/dashboard/history` — generation log, favorites, delete
- `/dashboard/billing` — plan comparison + demo checkout

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```
