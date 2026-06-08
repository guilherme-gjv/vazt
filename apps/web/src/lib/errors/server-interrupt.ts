/**
 * Server-side navigation bridge shared by the GraphQL `execute` helper and the
 * oRPC server interceptor.
 *
 * `unauthorized()` / `forbidden()` / `notFound()` from `next/navigation` throw
 * Next.js control-flow exceptions that render the matching special page
 * (`unauthorized.tsx` / `forbidden.tsx` / `not-found.tsx`). They only work in
 * server contexts (RSC, route handlers, server actions) and `unauthorized()` /
 * `forbidden()` require `experimental.authInterrupts` (enabled in
 * `next.config.mjs`).
 *
 * On the client this is a no-op: the thrown error must instead bubble through
 * TanStack Query to the `error.tsx` boundary.
 */
export async function triggerServerInterruptForStatus(
  status: number | undefined,
): Promise<void> {
  if (typeof window !== 'undefined') {
    return;
  }

  if (status !== 401 && status !== 403 && status !== 404) {
    return;
  }

  const { unauthorized, forbidden, notFound } = await import('next/navigation');

  // These throw — control never returns past the matching call.
  if (status === 401) {
    unauthorized();
  } else if (status === 403) {
    forbidden();
  } else {
    notFound();
  }
}
