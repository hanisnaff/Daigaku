# Daigaku account authentication setup

Daigaku uses Supabase Auth for email/password accounts. The browser receives only the Supabase project URL and publishable key. Never add a Supabase service-role key or secret key to frontend code.

## Daigaku Supabase project

- **Project:** Daigaku
- **Project reference:** `bccihpnyhitkumdhzjwi`
- **Region:** Mumbai (`ap-south-1`)
- **Project URL:** https://bccihpnyhitkumdhzjwi.supabase.co
- **Dashboard:** https://supabase.com/dashboard/project/bccihpnyhitkumdhzjwi

The project URL and publishable key are already configured as encrypted environment variables in the linked Vercel project for Production, Preview and Development.

## Vercel environment variables

- `DAIGAKU_SUPABASE_URL`: the Daigaku Supabase project URL.
- `DAIGAKU_SUPABASE_PUBLISHABLE_KEY`: the project's publishable key.

The runtime config endpoint exposes only these two public client values. It does not expose a service-role key.

## Finish the Supabase Auth URL configuration

Open [Daigaku Auth URL Configuration](https://supabase.com/dashboard/project/bccihpnyhitkumdhzjwi/auth/url-configuration) and set:

**Site URL**

```
https://daigaku-ecru.vercel.app
```

**Additional Redirect URLs**

Add these entries:

```
https://daigaku-ecru.vercel.app/**
https://daigaku-git-feat-monochrome-navigation-auth-b8a640-hitesh-5236.vercel.app/**
http://localhost:8000/**
```

The second entry is the current Vercel preview branch alias. If the preview domain changes, add the new preview URL here before testing email confirmation from that preview.

Then open [Authentication Providers](https://supabase.com/dashboard/project/bccihpnyhitkumdhzjwi/auth/providers), make sure Email is enabled, and review the email-confirmation requirement and email templates. Email confirmation is recommended for public signups.

## What works and what remains separate

The app implements email/password sign-up, sign-in, confirmation redirects and sign-out. Supabase persists the browser auth session and refreshes it automatically.

Authentication is not cloud workspace storage. Daigaku's academic, planner and tracker records still live in browser localStorage. Signing in does not upload, sync or back up those records to Supabase. Before enabling cross-device sync, add user-owned tables, row-level security policies and a tested migration/import path. Do not expose a service-role key in the browser.

## Google sign-in

Daigaku includes a **Continue with Google** button using Supabase OAuth. To enable it, open [Supabase Google provider settings](https://supabase.com/dashboard/project/bccihpnyhitkumdhzjwi/auth/providers), enable Google, and supply a Google OAuth Web client ID and client secret from your Google Cloud OAuth credentials. In Google Cloud, add the Supabase callback URL shown on that provider settings page as an authorised redirect URI. In Supabase Auth URL Configuration, keep the Daigaku production and preview URLs in the redirect allowlist. Do not put the Google client secret in frontend code or Vercel browser variables; enter it only in the Supabase provider configuration.
