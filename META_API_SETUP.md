# Meta Instagram API with Unified Login

1. In Meta Developers, select **Use cases → Manage messaging and content on Instagram → Customize → API setup with Unified Login**.
2. Create a configuration. Request only `instagram_basic` and `instagram_content_publish` for this app's current implemented publishing flow. Do not add ad permissions.
3. Set the redirect URL exactly to `https://YOUR-VERCEL-DOMAIN/api/instagram/callback`. Copy the configuration ID.
4. Add Vercel variables `META_APP_ID`, `META_APP_SECRET`, `META_LOGIN_CONFIG_ID`, and `INSTAGRAM_REDIRECT_URI`. Also set `TOKEN_ENCRYPTION_KEY` and `SUPABASE_SERVICE_ROLE_KEY`. Redeploy.
5. Apply both Supabase migrations, then sign in and use Integrations → Connect Instagram. Select the intended Instagram professional account and grant only the requested assets/permissions.

Unified Login uses the **Meta App ID and Secret**, Facebook Login for Business configuration ID and `graph.facebook.com`. Do not use separate legacy Instagram App ID/Secret values for this flow. The callback stores the business integration system-user token encrypted and records each shared Instagram account. The publisher currently supports a scheduled, approved JPEG post only. It does not use ads permissions or publish during setup/tests.

Meta documentation: [Unified Login setup](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/get-started), [authentication](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-unified-login/authentication).
