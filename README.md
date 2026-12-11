# Daigaku

Daigaku is a personal student workspace for academics, planning, focused study and everyday trackers. The interface uses a neutral grayscale design, with light and dark themes.

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS 4
- React Router
- TanStack Query
- Supabase Auth, PostgreSQL, Row Level Security and private Storage
- React Hook Form + Zod for validated forms
- Recharts for data visualisation
- Vitest, Testing Library and Playwright

## Run locally

Use Node.js 24 LTS and npm.

```bash
npm install
cp .env.example .env.local
```

Set the public Supabase values in `.env.local`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Then run:

```bash
npm run dev
```

Never place a Supabase service-role key or Google OAuth client secret in frontend environment variables.

## Database

The schema is maintained as versioned SQL migrations in `supabase/migrations/`. The current migrations create:

- Account profiles and personal workspaces
- Semesters and subjects, including attendance totals and attendance history
- Planner tasks and calendar events
- Study resources, private file storage and study sessions
- Habits, custom trackers and tracker entries
- Flashcard decks and cards
- Owner-scoped RLS policies, same-owner foreign keys and supporting indexes

New records are scoped to the authenticated owner. The application uses the Supabase publishable key; authorization is enforced by PostgreSQL RLS.

## Current app capabilities

- Public introduction, animated splash, email/password sign-in and Google OAuth flow
- Authenticated workspace with responsive navigation and grayscale light/dark themes
- Live overview metrics and a guided first-use checklist
- Semester and subject management with attendance logging
- Task and calendar-event management
- Study links, notes, private file uploads and study-session logging
- Habit check-ins and custom trackers with typed fields
- Insights calculated from the user's saved records
- One-time, resumable import of the previous browser-local Daigaku workspace. The importer keeps the original local data and uses stable IDs so interrupted imports can safely resume.

Google sign-in requires the Google provider to be configured in Supabase Auth. Email confirmation and redirect URLs must match the deployed site. Before opening public registration, enable leaked-password protection in Supabase Auth password security settings.

## Checks

```bash
npm run typecheck
npm test
npm run test:legacy
npm run check:legacy
npm run build
npm run test:e2e
```

The legacy app and its source files remain in the repository during the migration so existing user data and behavior can be compared. Do not remove the legacy implementation until the replacement has passed the full regression and data-import checks.
