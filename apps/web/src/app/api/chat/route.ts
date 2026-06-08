import { NextRequest } from 'next/server';
import { cookies } from 'next/headers';

export const maxDuration = 300; // 5 minutes — image generation can be slow

const AI_BASE =
  process.env.AI_BASE_URL ?? process.env.BASE_URL ?? 'http://localhost:3333';
const COOKIE_NAME = 'chat.token';

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  const res = await fetch(`${AI_BASE}/chat?userId=${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  return new Response(res.body, {
    status: res.status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = await request.arrayBuffer();

  const res = await fetch(`${AI_BASE}/chat`, {
    method: 'POST',
    headers: {
      'Content-Type': request.headers.get('Content-Type') ?? 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body,
  });

  console.log('le res ', res);

  return new Response(res.body, {
    status: res.status,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'text/event-stream',
      'Cache-Control': 'no-cache',
    },
  });
}
