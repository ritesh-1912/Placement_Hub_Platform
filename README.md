# Placement Hub

One platform combining **AI Resume Builder**, **Job Notification Tracker**, and **Placement Readiness** (JD analysis & prep). Built by merging three projects into a single app you can run locally or deploy.

---

## What’s included

| Tool | Path | Description |
|------|------|-------------|
| **Placement Hub (home)** | `/` | Landing page with links to all three tools |
| **Resume Builder** | `/resume/` | Build ATS-friendly resumes, live preview, templates, PDF export |
| **Job Tracker** | `/jobs/` | Track applications, match scores, digest, saved jobs, proof |
| **Placement Readiness** | `/dashboard` | Analyze JDs, extract skills, round checklists, 7-day plans, history |

From the dashboard sidebar you can open **Resume Builder** and **Job Tracker** (they run as embedded apps under `/resume/` and `/jobs/`). Each of those apps has a **Hub** link in the nav to return to the main platform.

---

## Tech

- **Shell:** React 18 + Vite + React Router + Tailwind (Placement Readiness app).
- **Resume Builder & Job Tracker:** Static HTML/CSS/JS in `public/resume/` and `public/jobs/` (served as-is by Vite).
- **Data:** All tools use `localStorage`; no backend required.

---

## Run locally

```bash
cd /Users/riteshgarg/Projects/PlacementHub
npm install
npm run dev
```

Open **http://localhost:5173**. Use the landing cards or the dashboard sidebar to open each tool.

---

## Build for production

```bash
npm run build
npm run preview
```

Preview serves the built app and static assets; `/resume/` and `/jobs/` continue to work from `dist/resume/` and `dist/jobs/` (Vite copies `public` into `dist`).

---

## Project structure

```
PlacementHub/
├── public/
│   ├── resume/          # AI Resume Builder (design-system from AIResumeBuild)
│   └── jobs/            # Job Notification Tracker (design-system from JobNotifTracker)
├── src/                  # Placement Readiness React app + hub shell
│   ├── pages/            # Landing, Dashboard, Analyze, Results, History, etc.
│   ├── layouts/          # DashboardLayout (nav with links to /resume/, /jobs/)
│   ├── components/
│   └── utils/
├── index.html
├── package.json
└── README.md
```

---

## Source projects

- **AIResumeBuild** → `public/resume/`
- **JobNotifTracker** → `public/jobs/`
- **PlacementReadyPltfrm** → `src/` (React app + hub landing and nav)

---

## License

Same as the respective source projects (see their repos).
