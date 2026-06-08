import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const AUTH_BASE = process.env.BASE_URL ?? 'http://localhost:3333';
const CLIENT_ID =
  process.env.CHAT_OAUTH_CLIENT_ID ??
  process.env.NEXT_PUBLIC_CHAT_OAUTH_CLIENT_ID ??
  'chat-app-client';
const COOKIE_NAME = 'chat.token';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME);
  return NextResponse.json({ authorized: Boolean(token?.value) });
}

export async function POST(request: NextRequest) {
  const { code, verifier, redirectUri, resource } = await request.json();

  if (!code || !verifier || !redirectUri) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
  }

  const params: Record<string, string> = {
    grant_type: 'authorization_code',
    code,
    redirect_uri: redirectUri,
    client_id: CLIENT_ID,
    code_verifier: verifier,
  };
  if (resource) params.resource = resource;

  const body = new URLSearchParams(params);

  const res = await fetch(`${AUTH_BASE}/api/auth/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json(
      { error: `Token exchange failed: ${text}` },
      { status: 400 },
    );
  }

  const data = await res.json();
  const accessToken = data.access_token;

  if (!accessToken) {
    return NextResponse.json(
      { error: 'No access token in response' },
      { status: 400 },
    );
  }

  const response = NextResponse.json({ authorized: true });
  response.cookies.set(COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: data.expires_in ?? 3600,
    path: '/',
  });

  return response;
}
