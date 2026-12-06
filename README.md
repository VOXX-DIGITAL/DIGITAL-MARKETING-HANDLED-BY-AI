# VOXX AI Marketing Engine

Private marketing workspace for VOXX DIGITAL. **Beyond Code. Beyond Ordinary.**

This project includes a responsive dashboard, server-side Groq draft-generation endpoint, owner-scoped Supabase schema, OAuth initiation/state-check scaffold, SVG poster generation endpoint, route foundations and a health-check workflow. The dashboard is explicitly in demo mode and displays sample data only. Instagram publishing, analytics, persistence and full authentication are not active yet; see `PROJECT_STATUS.md`.

## Local setup

1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env.local` and provide credentials as features are added.
4. Run `npm run dev` and open http://localhost:3000.

## Checks

Run `npm run build` for a production build and `npm run lint` for ESLint.

## Deployment

Deploy to a Next.js compatible host such as Vercel after configuring environment variables. Vercel Hobby has restrictions for commercial use; review the provider's current terms before deploying a business tool. Configure Supabase and Meta redirect URLs to match the deployed domain.

ENGINEERED BY VOXX DIGITAL · BUILD · AUTOMATE · SCALE · Beyond Code. Beyond Ordinary.
GitHub: https://github.com/VOXX-DIGITAL
