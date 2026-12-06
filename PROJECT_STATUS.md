# VOXX AI Marketing Engine — status

## Implemented foundation
- [x] New Next.js App Router TypeScript project structure, responsive VOXX dashboard, logo and PWA manifest.
- [x] Demo dashboard clearly marks sample metrics.
- [x] Environment template and server-side health/config visibility.
- [x] Groq server route with request validation, model selection, bounded input, JSON mode and explicit provider errors.
- [x] Supabase initial schema for owner data, brand/services, content, jobs, campaigns, integrations, logs, notifications and analytics snapshots with RLS.
- [x] Instagram OAuth start URL and short-lived state validation callback.
- [x] SVG poster generation endpoint with 3 formats and 15 template variants (palette variants); content is escaped.
- [x] Route foundations for content, studio, reels, calendar, campaigns, automation, analytics, brand, services, integrations, media, activity and settings.
- [x] Supabase SSR session refresh and email/password sign-in route foundation; optional owner UUID access check.
- [x] Interactive poster studio with editable copy, canvas dimensions, template selection, preview and SVG download.
- [x] Carousel copy generation route with validated slide count and language.
- [x] Authenticated content list/create API and brand profile get/update APIs with Zod validation and RLS-backed session.
- [x] All five requested workflow files exist; non-health scheduled jobs are safe placeholders and cannot publish.
- [x] Dependencies installed; production build passes; ESLint passes.
- [x] Schedule validation and deliberately disabled publishing endpoint.
- [x] Daily GitHub-triggered draft generation and next-day scheduling (Approval mode, owner/day idempotency, daily AI quota, pause check).
- [x] Authenticated automation settings endpoint; schedule endpoint persists owner-scoped publishing jobs with duplicate-key protection.
- [x] Instagram API Unified Login code exchange, encrypted token persistence, owner-gated connect route, and safe callback-stage diagnostics.
- [x] Integrations page reads the signed-in owner's saved Instagram account from Supabase and displays its live username and connection state.
- [x] Content workspace creates a captioned post, uploads JPEG media to a private Supabase bucket, schedules it, and requires owner approval before queueing.
- [x] Creative Studio exports JPEG posters for the Instagram publishing flow.
- [x] Due-post publishing worker using official container/status/publish endpoints, emergency pause, approval gate, media requirement and daily limit.
- [x] Approval action queues the approved scheduled post; integrations page provides a connect action and credential guide.
- [x] Health check workflow and setup/security/architecture guides.

## Remaining before production
- [ ] Verify Supabase Auth session, owner authorization and database CRUD integration.
- [ ] Live HTTP smoke tests for built server (local endpoint requests timed out in this environment).
- [ ] Validate Meta OAuth and publishing against the owner's configured Meta app and eligible test account; no live publish test has been performed.
- [ ] Deploy the latest OAuth callback diagnostics and verify `TOKEN_ENCRYPTION_KEY` is valid base64 for exactly 32 random bytes.
- [ ] Add automatic artwork attachment for autopilot mode; publisher currently requires a JPEG asset already attached to the post.
- [ ] Apply `0004_scheduling_permissions.sql` in the connected Supabase project before using the new scheduling and media upload screens.
- [ ] Carousel editor UI and persisted service catalog CRUD.
- [ ] Visual poster editor, JPEG/PNG conversion, carousel ZIP/export and 15 distinct art-directed templates.
- [ ] FFmpeg rendering worker and thumbnail preview.
- [ ] Real analytics and recommendations from authorized metrics.
- [ ] Replace reel/analytics workflow placeholders with authenticated integrations; add rate limiting and responsive functional tests.
- [ ] Add remaining automated functional tests.

**No real Instagram content has been published. No sample metrics are presented as live results.** External integration routes report unavailable/pending configuration.
