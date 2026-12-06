# VOXX AI Marketing Engine

Private social content and scheduling workspace for VOXX DIGITAL. **Beyond Code. Beyond Ordinary.**

## Features

- Responsive VOXX dashboard, content library, carousel copy builder and SVG poster studio.
- Supabase Auth session foundation and owner-scoped database migration with row-level security.
- Server-side Groq draft generation.
- Daily GitHub Actions draft creation and next-day scheduling in Asia/Kolkata, with approval mode, usage limits and a pause switch.
- Instagram Login authorization, encrypted long-lived token storage and refresh, plus a due-job publisher for approved JPEG posts.

Live integrations require credentials and provider setup. No account is connected by default, and no live publishing test has been performed. See `PROJECT_STATUS.md` for remaining limitations; publishing currently needs JPEG media attached to each post.

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm install` in this folder.
3. Copy `.env.example` to `.env.local` and fill in server-side credentials.
4. Apply `supabase/migrations/0001_core.sql` to your Supabase project.
5. Run `npm run dev` and open http://localhost:3000.

## Checks

- `npm run build`
- `npm run lint`

## Deployment

Deploy to a Next.js compatible provider after setting the environment variables and GitHub Actions secrets. Set the exact Meta OAuth redirect URL. GitHub scheduled workflows may be delayed and must exist on the default branch. Review your host's commercial-use terms before deploying a business tool.

ENGINEERED BY VOXX DIGITAL · BUILD · AUTOMATE · SCALE · Beyond Code. Beyond Ordinary.
GitHub: https://github.com/VOXX-DIGITAL
