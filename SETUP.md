# Setup

1. Install Node.js 20+ and run `npm install` in this folder.
2. Copy `.env.example` to `.env.local`.
3. Create a Supabase project and apply `supabase/migrations/0001_core.sql` in its SQL editor.
4. Add Supabase URL and anon key to `.env.local`. Set `OWNER_USER_ID` to the owner UUID and disable public signups in Supabase Auth.
5. Add a Groq API key and selected model to enable server-side text generation.
6. Register an Instagram Login app with Meta. Add the exact callback URL from `INSTAGRAM_REDIRECT_URI`; configure tester roles and required permissions.
7. Run `npm run dev`. Inspect `/api/health` to see which integrations have configuration.
8. Deploy to a Next.js host and set the same secrets in its environment settings.
9. Add GitHub repository secrets `APP_URL` and `AUTOMATION_SECRET`. Sign in, set Approval mode, and unpause automation. Daily workflow runs create next-day drafts that require approval.

Live Instagram exchange/publishing and account persistence are not complete yet. Do not use a real publishing workflow until those steps are implemented and verified.
