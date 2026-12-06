# Security

Keep provider secrets server-side. Disable open registration. The migration applies owner-scoped RLS. OAuth state is random, short-lived, HttpOnly and Secure. Do not store access tokens until encryption at rest and key rotation are implemented. AI requests are validated and bounded; generation output is untrusted data and must be reviewed. No publishing tests send real content.
