# Daigaku

**A personal workspace for student life.**

Daigaku opens with an animated identity screen and a text-led introduction, then asks visitors to sign in or create an account before entering the workspace. New accounts start with a blank student workspace: create your profile and semester, then add only the subjects, attendance, deadlines, study resources and personal trackers you choose. No sample records or pre-filled student data.

<p align="center">
  <a href="https://daigaku-ecru.vercel.app/"><strong>Open the live app</strong></a>
  ·
  <a href="https://github.com/hanisnaff/Daigaku">Source code</a>
</p>

## What you can do

- **Overview** — see summaries generated only from records you have entered.
- **Academics & semesters** — organise subjects, marks, credits and attendance.
- **Planner** — keep track of classes, deadlines and tasks.
- **Study library** — create resource entries for notes, study guides, PDFs, links and basic question/answer flashcard sets. File uploads and spaced-repetition scheduling are not implemented yet.
- **Insights** — review progress and opt in to personal habit insights.
- **Personal space & custom trackers** — record routines and build trackers around the information that matters to you.
- **Workspace backup** — export and import your workspace data.
- **Visual feature walkthrough** — follow an interactive, highlighted tour of the actual app navigation and features after first workspace setup.
- **Public onboarding** — animated logo splash, product introduction, and separate sign-in / sign-up screens before the workspace.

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
- Supabase email/password authentication and a Google OAuth flow are implemented. Google sign-in still requires a Google OAuth client ID and client secret configured in Supabase; the client secret must never be placed in frontend code. Follow [AUTH_SETUP.md](AUTH_SETUP.md).
- Do not put a Supabase service-role key or other server secret in browser code.

## Project status

Daigaku is under active development. Some areas are still evolving; the live app and the repository README describe the current implementation, not a promise that every planned feature is already available.

## Links

- **Live app:** https://daigaku-ecru.vercel.app/
- **Repository:** https://github.com/hanisnaff/Daigaku
- **Issues & bug reports:** https://github.com/hanisnaff/Daigaku/issues
- **Pull requests:** https://github.com/hanisnaff/Daigaku/pulls
