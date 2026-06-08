'use client';

import { resolveErrorStatus } from '@/lib/errors';

import { UnauthorizedError } from './unauthorized-error';
import { ForbiddenError } from './forbidden';
import { NotFoundError } from './not-found-error';
import { TooManyRequestsError } from './too-many-requests-error';
import { GeneralError } from './general-error';

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * Client error boundary used by `app/error.tsx` and segment-level `error.tsx`
 * files. Reports to Sentry and renders the page matching the error's resolved
 * HTTP status — covering errors thrown by TanStack Query (oRPC + GraphQL) that
 * bubble up on the client, where Next.js server interrupts do not apply.
 */
export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  const status = resolveErrorStatus(error);

  switch (status) {
    case 401:
      return <UnauthorizedError />;
    case 403:
      return <ForbiddenError />;
    case 404:
      return <NotFoundError />;
    case 429:
      return <TooManyRequestsError onRetry={reset} />;
    default:
      return <GeneralError onRetry={reset} />;
  }
}
