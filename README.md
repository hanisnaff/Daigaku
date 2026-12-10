# Daigaku

**A personal workspace for student life.**

Daigaku brings your academic records, semester planning, study resources and personal trackers into one focused dashboard. It is designed to make everyday student organisation clearer without turning it into another noisy productivity app.

<p align="center">
  <a href="https://daigaku-ecru.vercel.app/"><strong>Open the live app</strong></a>
  ·
  <a href="https://github.com/hanisnaff/Daigaku">Source code</a>
</p>

## What you can do

- **Overview** — see your current semester, GPA estimate, attendance, open tasks and study streak at a glance.
- **Academics & semesters** — organise subjects, marks, credits and attendance.
- **Planner** — keep track of classes, deadlines and tasks.
- **Study library** — keep revision resources connected to your subjects.
- **Insights** — review progress and opt in to personal habit insights.
- **Personal space & custom trackers** — record routines and build trackers around the information that matters to you.
- **Workspace backup** — export and import your workspace data.
- **Installable, offline-friendly app shell** — use the PWA shell and keep your workspace data in the current browser.

## Live app

**Production:** https://daigaku-ecru.vercel.app/

The live app is the Vercel deployment connected to this repository. Preview deployments are created for feature branches and pull requests; they are not the production URL.

## Tech

- HTML, CSS and vanilla JavaScript
- Browser `localStorage` for workspace data
- Service worker and web app manifest for the PWA shell
- Supabase Auth integration (requires project configuration; see [AUTH_SETUP.md](AUTH_SETUP.md))

No frontend framework or build step is required for the current app.

## Run locally

You need Node.js for the automated checks. To run the static app locally, use any local HTTP server from the repository root. For example:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

Opening `index.html` directly with a `file://` URL is not recommended because service workers and some browser features require HTTP or HTTPS.

## Checks

Run the smoke tests and JavaScript syntax checks:

```bash
npm test
npm run check:syntax
```

GitHub Actions runs these checks for pull requests and pushes to the configured branches.

## Data, privacy and account status

- Workspace records currently live in the browser where they were created. Clearing browser storage or changing devices can make those records unavailable, so export backups regularly.
- Signing in does **not** currently sync academic or planner data across devices.
- Supabase email/password authentication is implemented but remains disabled until the Daigaku Supabase project and the required Vercel environment variables are configured. Follow [AUTH_SETUP.md](AUTH_SETUP.md).
- Do not put a Supabase service-role key or other server secret in browser code.

## Project status

Daigaku is under active development. Some areas are still evolving; the live app and the repository README describe the current implementation, not a promise that every planned feature is already available.

## Links

- **Live app:** https://daigaku-ecru.vercel.app/
- **Repository:** https://github.com/hanisnaff/Daigaku
- **Issues & bug reports:** https://github.com/hanisnaff/Daigaku/issues
- **Pull requests:** https://github.com/hanisnaff/Daigaku/pulls
