# SMS PRO — DEV setup

Project: sms-pro-dev (jnqxiggbzpbrbuydvlwf), isolated from schools.

Local `.env.local` (do not commit):
```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://jnqxiggbzpbrbuydvlwf.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_VF_V6HOcVhanN2MoavJyng_IhXueUaJ
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```
Use a DEV-only server secret through the local environment if required; never copy production credentials or commit secrets.

Auth dashboard: https://supabase.com/dashboard/project/jnqxiggbzpbrbuydvlwf/auth/url-configuration
Configure local Site URL and exact callback redirect for the actual local port. Auth settings not modified: connector has no Auth configuration action. Invitation token_hash flow still requires implementation/verification.

Three synthetic plans seeded from supabase/seed.dev.sql at 7ca67a63a43169d70ce6383606411d4e2d491991. Verified TRIAL-30D, ESSENTIEL-AN, PRO-COMPLET-AN. No production records copied. No Auth users created.
