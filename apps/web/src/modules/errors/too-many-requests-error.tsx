'use client';
import { Hourglass } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { ErrorLayout } from './error-layout';
import { Button } from '@/components/ui/button';

interface TooManyRequestsErrorProps {
  /** Retry handler — wired to the boundary's `reset` when used as a fallback. */
  onRetry?: () => void;
  className?: string;
}

/**
 * Rendered for HTTP 429 (rate limit) errors that bubble through the client
 * error boundary. There is no Next.js server interrupt for 429, so — like 500 —
 * it is handled entirely on the client. We avoid an immediate retry and instead
 * ask the user to wait, since hammering the endpoint only extends the limit.
 */
export function TooManyRequestsError({
  onRetry,
  className,
}: TooManyRequestsErrorProps) {
  const router = useRouter();

  return (
    <ErrorLayout
      code={429}
      icon={Hourglass}
      title="Muitas requisições"
      description={
        <>
          Você fez muitas requisições em pouco tempo. <br /> Aguarde alguns
          instantes antes de tentar novamente.
        </>
      }
      className={className}
    >
      <Button variant="outline" onClick={() => router.back()}>
        Voltar
      </Button>
      <Button onClick={() => (onRetry ? onRetry() : router.refresh())}>
        Tentar novamente
      </Button>
    </ErrorLayout>
  );
}
