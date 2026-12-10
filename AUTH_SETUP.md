# Daigaku account authentication setup

Daigaku uses Supabase Auth for email/password accounts. The browser receives only the Supabase project URL and publishable (or legacy anon) key; never add a service-role or secret key to frontend code.

## Required Vercel environment variables

Add these to the linked Daigaku Vercel project for Preview and Production:

- `DAIGAKU_SUPABASE_URL`: the Supabase project URL.
- `DAIGAKU_SUPABASE_PUBLISHABLE_KEY`: the project's publishable key. The legacy anon key is also accepted as `DAIGAKU_SUPABASE_ANON_KEY`.

Redeploy the preview after adding them.

## Supabase Auth settings

In the Supabase dashboard:

1. Enable Email as an authentication provider.
2. Set the Site URL to the Daigaku production URL.
3. Add the production URL and the Vercel preview domain(s) to the allowed redirect URLs.
4. Configure email confirmation and the email templates before allowing public signups.

The application uses email/password sign-up, sign-in, confirmation redirects and local-session sign-out. Supabase stores the browser auth session and refreshes it automatically.

## Important data boundary

Authentication is not the same as cloud workspace storage. The current Daigaku records still live in browser localStorage. Signing in does not upload, sync, or back up academic records to Supabase. Before enabling cross-device sync, add user-owned tables, row-level security policies, and a tested migration/import path. Do not expose a service-role key in the browser.
