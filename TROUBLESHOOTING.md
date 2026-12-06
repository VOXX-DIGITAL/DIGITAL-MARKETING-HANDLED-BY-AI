# Troubleshooting

- `npm install` fails or stalls: check network/proxy access to npm registry, then retry from the project directory.
- `/api/health` shows integrations false: add the matching environment values and restart the server.
- AI generation returns 503: set `GROQ_API_KEY`; 502 means the provider rejected or failed the request.
- Instagram OAuth says not configured: set Meta app ID, app secret and redirect URI. Callback currently validates state but does not exchange tokens.
