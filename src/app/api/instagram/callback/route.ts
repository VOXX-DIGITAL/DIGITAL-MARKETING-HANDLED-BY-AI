import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { createClient as createAdmin } from '@supabase/supabase-js';
import { assertTokenEncryptionKey, encryptToken } from '@/lib/token-crypto';

type MetaError = { code?: number; error_subcode?: number; type?: string };
function metaErrorDetails(value: { error?: MetaError }) {
  return {
    metaCode: value.error?.code ?? null,
    metaSubcode: value.error?.error_subcode ?? null,
    metaType: value.error?.type ?? null,
  };
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  if (url.searchParams.has('error')) return NextResponse.redirect(new URL('/integrations?instagram=cancelled', url));

  const code = url.searchParams.get('code')?.replace(/#_$/, '');
  const state = url.searchParams.get('state');
  const stateCookie = req.headers.get('cookie')?.match(/(?:^|; )ig_oauth_state=([^;]+)/)?.[1];
  if (!code || !state || !stateCookie || state !== stateCookie) {
    return Response.json({ error: 'Invalid or expired OAuth state. Start a new connection from Integrations.' }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || (process.env.OWNER_USER_ID && user.id !== process.env.OWNER_USER_ID)) {
    return Response.json({ error: 'Owner sign-in required.' }, { status: 401 });
  }

  const appId = process.env.META_APP_ID;
  const appSecret = process.env.META_APP_SECRET;
  const redirectUri = process.env.INSTAGRAM_REDIRECT_URI;
  if (!appId || !appSecret || !redirectUri || !process.env.TOKEN_ENCRYPTION_KEY || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return Response.json({ error: 'Meta App ID/Secret, redirect URL, token encryption key and Supabase server key must be configured.' }, { status: 503 });
  }
  try {
    assertTokenEncryptionKey();
  } catch {
    return Response.json({ error: 'TOKEN_ENCRYPTION_KEY is invalid. Set it to base64 encoding of exactly 32 random bytes, then redeploy.' }, { status: 503 });
  }

  let stage = 'token_exchange';
  try {
    const version = process.env.META_API_VERSION || 'v27.0';
    const exchangeUrl = new URL(`https://graph.facebook.com/${version}/oauth/access_token`);
    exchangeUrl.searchParams.set('client_id', appId);
    exchangeUrl.searchParams.set('client_secret', appSecret);
    // Meta may validate this against the redirect_uri used in the authorization request.
    exchangeUrl.searchParams.set('redirect_uri', redirectUri);
    exchangeUrl.searchParams.set('code', code);
    const exchangeResponse = await fetch(exchangeUrl, { signal: AbortSignal.timeout(20000) });
    const tokenData = await exchangeResponse.json();
    if (!exchangeResponse.ok || !tokenData.access_token) {
      return Response.json({
        stage: 'token_exchange',
        error: 'Meta rejected the login code. Check that the Meta App ID/Secret belong to this app, and that the redirect URL matches exactly in the login request and token exchange. Start a fresh login.',
        ...metaErrorDetails(tokenData),
      }, { status: 502 });
    }

    const token = String(tokenData.access_token);
    const api = `https://graph.facebook.com/${version}`;
    stage = 'business_lookup';
    const meUrl = new URL(`${api}/me`);
    meUrl.searchParams.set('fields', 'client_business_id');
    meUrl.searchParams.set('access_token', token);
    const meResponse = await fetch(meUrl, { signal: AbortSignal.timeout(15000) });
    const me = await meResponse.json();
    if (!meResponse.ok || !me.client_business_id) {
      return Response.json({ stage: 'business_lookup', error: 'Could not read the connected business portfolio.', ...metaErrorDetails(me) }, { status: 502 });
    }

    stage = 'instagram_account_lookup';
    const accountsUrl = new URL(`${api}/me/assigned_instagram_accounts`);
    accountsUrl.searchParams.set('fields', 'id,username');
    accountsUrl.searchParams.set('access_token', token);
    const accountsResponse = await fetch(accountsUrl, { signal: AbortSignal.timeout(15000) });
    const accountsData = await accountsResponse.json();
    if (!accountsResponse.ok || !Array.isArray(accountsData.data) || accountsData.data.length === 0) {
      return Response.json({ stage: 'instagram_account_lookup', error: 'No Instagram professional account was shared. Check the selected assets and instagram_basic permission.', ...metaErrorDetails(accountsData) }, { status: 502 });
    }

    stage = 'token_encryption';
    const encryptedToken = encryptToken(token);
    const expiresAt = tokenData.expires_in ? new Date(Date.now() + Number(tokenData.expires_in) * 1000).toISOString() : null;
    stage = 'supabase_storage';
    const admin = createAdmin(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (const account of accountsData.data) {
      const { error } = await admin.from('instagram_accounts').upsert({
        owner_id: user.id,
        ig_user_id: String(account.id),
        username: account.username || null,
        token_ciphertext: encryptedToken,
        token_expires_at: expiresAt,
        client_business_id: String(me.client_business_id),
        config_id: process.env.META_LOGIN_CONFIG_ID,
        connected_at: new Date().toISOString(),
      }, { onConflict: 'owner_id,ig_user_id' });
      if (error) return Response.json({
        stage: 'supabase_storage',
        error: 'Meta connected the account, but Supabase could not store it securely.',
        databaseCode: error.code ?? null,
        databaseMessage: error.message,
      }, { status: 500 });
    }

    stage = 'complete';
    const response = NextResponse.redirect(new URL('/integrations?instagram=connected', url));
    response.cookies.delete('ig_oauth_state');
    return response;
  } catch (error) {
    console.error('Instagram Unified Login callback failed', { stage, errorName: error instanceof Error ? error.name : 'UnknownError' });
    return Response.json({ stage, error: 'Instagram connection stopped at this callback stage. Check Vercel environment settings and the matching Meta/Supabase setup.' }, { status: 502 });
  }
}
