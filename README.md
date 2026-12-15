# Daigaku

**A focused workspace for managing university life — academics, planning, study, and personal progress in one place.**

Daigaku brings the everyday parts of student life into a single, organised workspace. Track courses and attendance, plan tasks and calendar events, keep study resources together, build habits, and review progress through a clean interface designed to stay out of the way.

<p align="center">
  <a href="https://daigaku-ecru.vercel.app"><strong>Live Demo</strong></a>
  ·
  <a href="https://github.com/hanisnaff/Daigaku"><strong>GitHub Repository</strong></a>
</p>

## Overview

Daigaku is built around a personal workspace for each signed-in student. It combines academic records with planning and study tools, with responsive navigation and grayscale light and dark themes.

## Features

- **Academic tracking** — organise semesters and courses, and record attendance.
- **Planning** — manage tasks and calendar events.
- **Study workspace** — save study links and notes, upload private files, and log study sessions.
- **Habits and trackers** — record habit check-ins and create custom trackers with typed fields.
- **Progress insights** — view metrics calculated from your saved records.
- **Account access** — email/password authentication and Google sign-in through Supabase Auth.
- **Personal data migration** — import an existing browser-local Daigaku workspace with a resumable process that preserves the original local data.
- **Responsive interface** — use the workspace across screen sizes, with light and dark grayscale themes.

## Tech stack

| Area | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing and data | React Router, TanStack Query |
| Backend | Supabase Auth, PostgreSQL, Row Level Security, private Storage |
| Forms and validation | React Hook Form, Zod |
| Visualisation | Recharts |
| Testing | Vitest, Testing Library, Playwright |

## Run locally

Use **Node.js 24 LTS** and npm.

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/hanisnaff/Daigaku.git
   cd Daigaku
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

3. Add your Supabase project URL and publishable key to `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Database and security

Database changes are maintained as versioned SQL migrations in `supabase/migrations/`. The schema covers profiles and personal workspaces, semesters and courses, attendance, planner data, study resources and sessions, habits, custom trackers, and flashcards.

User-owned records are protected with PostgreSQL Row Level Security (RLS), owner-scoped relationships, and supporting indexes. Private uploads use Supabase Storage.

**Security note:** never expose a Supabase service-role key or Google OAuth client secret in frontend code or `VITE_*` environment variables. Configure Google sign-in, email confirmation, and allowed redirect URLs in the Supabase dashboard. Enable leaked-password protection in Supabase Auth before opening public registration.

## Useful commands

```bash
npm run typecheck
npm test
npm run test:legacy
npm run check:legacy
npm run build
npm run test:e2e
```

## Project links

- **Live application:** https://daigaku-ecru.vercel.app
- **Source code:** https://github.com/hanisnaff/Daigaku
- **Developer portfolio:** https://hitesh-jogeshwari-portfolio.vercel.app/

---

Built by [Hitesh Jogeshwari](https://github.com/hanisnaff).
