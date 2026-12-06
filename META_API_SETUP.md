# Meta / Instagram setup

Add the Instagram product to a Meta developer app and configure Business Login with `INSTAGRAM_REDIRECT_URI` as an exact allowed redirect. Add your professional account as an app tester during development and request the access level Meta requires for production. This app requests `instagram_business_basic` and `instagram_business_content_publish`.

Set `INSTAGRAM_APP_ID` and `INSTAGRAM_APP_SECRET` (or the `META_APP_ID` and `META_APP_SECRET` fallbacks), callback URL, and `TOKEN_ENCRYPTION_KEY` (base64 encoding of 32 random bytes). The server exchanges the one-time code, exchanges and refreshes long-lived tokens, and stores tokens encrypted. The app needs Supabase service-role credentials on the server only.

For publishing, create the `media` Storage bucket or set `SUPABASE_MEDIA_BUCKET`, and add JPEG assets to content. Meta must be able to fetch the temporary signed media URL during processing. Only approved, scheduled jobs are eligible; the scheduled publishing workflow checks the emergency pause and daily limit. Test with a non-production/test account first. Instagram publishing is subject to Meta permission review, account eligibility, media constraints and rate limits.
