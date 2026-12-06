# Architecture

Next.js App Router serves the dashboard and server-side integration routes. Supabase Auth and PostgreSQL are the intended identity/data layer; the migration scopes rows by `auth.uid()`. Groq calls are server-side only. Instagram authorization uses OAuth authorization-code flow and an explicit state cookie. Background automation is intended to invoke authenticated server endpoints from GitHub Actions. Publishing is owner-approved by default; no autopilot publisher is active in this foundation.

## Trust boundaries
- Browser: public app configuration only; no provider secrets.
- Next.js server: Groq and Meta credentials; OAuth callback; future job endpoints.
- Supabase: RLS-protected user data. Store provider tokens encrypted before enabling token persistence.
- GitHub Actions: short-lived automation secret, no credentials committed.
