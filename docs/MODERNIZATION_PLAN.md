# Daigaku modernization plan

## Goal
Move Daigaku from a large browser-only prototype to a maintainable, responsive student workspace with account-owned data, reliable forms, useful insights, and a tested deployment pipeline. Preserve the existing product flow and user data during migration.

## Audit baseline (main at e0da229)

- Static HTML/CSS/vanilla JavaScript application. The main UI logic is one approximately 90 KB js/app.js file; the main stylesheet is approximately 64 KB.
- Supabase currently handles authentication only. The linked project is active but has no public application tables and no recorded migrations. Academic, planner, study, habit, tracker, and profile data remain in browser localStorage, partitioned by user ID. Signing in on another device does not restore those records.
- Supabase security advisor reports leaked-password protection is disabled. Enable it before opening public account registration.
- Guest-to-user migration copies local data once, but there is no database-backed sync or cross-device conflict strategy.
- UI is built by concatenating HTML strings and delegating actions through data-action attributes. Component boundaries, type checking, and isolated UI tests are limited.
- There are overlapping/legacy root pages and duplicate README casing (README.md and Readme.md).
- package.json has no app build step or runtime dependencies. Existing CI checks JavaScript syntax and a smoke-test script. tests/app.test.mjs exists but is not wired into the package test command.
- Three overlapping workflow files exist and should be consolidated after verifying their triggers and checks. The standalone app.test.mjs suite is stale: it targets old subject-form/dashboard markup and is not part of the current npm test command.
- Keep the current Vercel production app untouched until a replacement preview passes review.

## Chosen stack

Use stable, widely supported tools rather than adding infrastructure for its own sake:
- Vite 8.4 + React 19.3 + TypeScript for a component-based SPA with fast development and static-hosting compatibility. Pin exact stable package versions and commit the generated lockfile.
- Tailwind CSS 4 + shadcn/ui (Radix primitives) + Lucide for consistent accessible UI. Preserve Daigaku's neutral grayscale visual direction.
- React Router for explicit routes and layouts.
- TanStack Query for server state, loading/error states, cache invalidation, and mutations.
- Supabase Auth + Postgres + Storage for user-owned persistence and file attachments. Browser code receives only the publishable key.
- React Hook Form + Zod for validated forms and typed data boundaries.
- Recharts for purposeful academic/study insights.
- date-fns for predictable date handling.
- Vitest + React Testing Library for unit/component tests, and Playwright for end-to-end flows.
- vite-plugin-pwa for an installable, update-safe PWA after online app flows are stable.

## Product architecture

- app/: router, providers, app shell, error boundaries.
- components/ui/: reusable accessible primitives.
- features/auth/: sign-in, sign-up, Google OAuth, session handling.
- features/workspace/: profile and workspace onboarding.
- features/academics/: semesters, subjects, marks, credits, attendance.
- features/planner/: tasks, deadlines, calendar and events.
- features/study/: resources, notes metadata, study sessions and flashcards.
- features/personal/: habits and custom trackers.
- features/insights/: GPA, attendance, study time and completion analytics.
- lib/supabase/: typed client and database helpers.
- lib/validation/: shared Zod schemas.
- lib/migrations/: local-data import and versioning helpers.

## Data and security rules

- Every persisted record must have an owner (user_id), timestamps, foreign keys and appropriate indexes.
- Enable Row Level Security on every exposed table. Policies must scope SELECT, INSERT, UPDATE and DELETE to auth.uid() = user_id; UPDATE policies must include both USING and WITH CHECK.
- Never use editable user metadata for authorization. Never put service-role or Google client secrets in frontend code.
- Use migrations checked into the repository. Do not mutate production schema without a reviewed migration and verification query. New Supabase projects no longer automatically expose newly created public tables through the Data API, so required role grants must be explicit as well as RLS policies.
- Treat local storage as an intentional offline cache, not the sole source of truth for signed-in accounts.
- Add a one-time, idempotent importer for existing daigaku.workspace.v1.* localStorage formats. Do not delete local data after upload until the server copy has been read back and verified.
- Retain export/restore so users control their workspace.

## Migration sequence

1. Baseline and safeguards: retain the current app on main; work on this branch; make existing tests run; record routes, actions, local-storage schema, and auth behavior.
2. Application foundation: add Vite, React, TypeScript, routing, design tokens, shared layout, error/loading/empty states, and CI build/type/test checks. Keep the old experience available during transition.
3. Feature migration: port onboarding and auth first, then academics/semesters, planner, study, personal trackers, settings and insights. Preserve behavior and validate each feature before switching routes.
4. Persistence: add reviewed Supabase migrations, RLS, typed data access, sync states and safe local-data import. Test with two accounts to prove isolation.
5. Quality and deployment: run unit, component, accessibility and browser E2E checks; test mobile widths and both themes; deploy a preview; verify auth redirects and data flows before promoting production.
6. Cleanup: remove legacy pages, old renderer, redundant workflows and stale service-worker caches only after the replacement is confirmed.

## Acceptance criteria

- No existing feature is removed without an explicit replacement or documented decision.
- Existing local workspaces can be imported without duplicate or lost records.
- Two test users cannot read or mutate one another's data.
- Sign-up, sign-in, Google OAuth (when provider credentials are configured), sign-out, session refresh and redirect handling work.
- CRUD flows, search, calendar dates, GPA/attendance calculations, import/export and responsive navigation have automated coverage.
- CI runs lint, typecheck, unit/component tests, production build and browser E2E checks.
- Light mode uses white/light grey only; dark mode uses consistent charcoal/grey; active states are clearly distinguishable.
- Production is not replaced until the preview passes acceptance checks.