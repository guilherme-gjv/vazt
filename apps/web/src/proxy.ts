import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { betterFetch } from '@better-fetch/fetch';

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/api/auth/')) {
    // if (request.headers.get('x-self')) {
    //   return NextResponse.next();
    // }
    const rewrittenPath = request.nextUrl.pathname.replace(
      '/api/auth/',
      `${process.env.BASE_URL!}/api/auth/`,
    );
    const rewrittenUrl = new URL(rewrittenPath, request.url);
    rewrittenUrl.search = request.nextUrl.search; // Preserve query strings
    return NextResponse.rewrite(rewrittenUrl);
  }

  if (
    request.method === 'POST' &&
    (request.nextUrl.pathname === '/graphql' ||
      request.nextUrl.pathname === '/api/graphql')
  ) {
    const rewrittenPath = request.nextUrl.pathname.replace(
      '/graphql',
      `${process.env.BASE_URL!}/graphql`,
    );
    const rewrittenUrl = new URL(rewrittenPath, request.url);
    rewrittenUrl.search = request.nextUrl.search; // Preserve query strings
    return NextResponse.rewrite(rewrittenUrl);
  }

  const { data: session } = await betterFetch<any>('/api/auth/get-session', {
    baseURL: request.nextUrl.origin,
    headers: {
      cookie: request.headers.get('cookie') || '', // Forward the cookies from the request
      'x-self': 'true', // Custom header to identify internal auth requests
    },
  });

  const isProtectedRoute = protectedRoutes.some((fn) =>
    fn(request.nextUrl.pathname),
  );

  const isPublicRoute = publicRoutes.some((fn) => fn(request.nextUrl.pathname));

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', request.nextUrl.pathname);

  // WARN:
  // THIS IS NOT SECURE!
  // This is the recommended approach to optimistically redirect users
  // We recommend handling auth checks in each page/route
  if (!session && isProtectedRoute) {
    return NextResponse.redirect(new URL(PROTECTED_REDIRECT, request.url));
  }

  if (session && isPublicRoute) {
    const isLoginWithParams =
      request.nextUrl.pathname.startsWith('/login') &&
      request.nextUrl.searchParams.size > 0;

    if (!isLoginWithParams) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

const PROTECTED_REDIRECT = '/login';

const protectedRoutes: Array<(pathname: string) => boolean> = [
  (path) => path.startsWith('/dashboard'),
  (path) => path.startsWith('/user/settings'),
];

const publicRoutes: Array<(pathname: string) => boolean> = [
  (path) => path.startsWith('/login'),
  (path) => path.startsWith('/sign-up'),
];

export const config = {
  matcher: ['/((?!_next/static|_next/image|.*\\.png$).*)'],
};
