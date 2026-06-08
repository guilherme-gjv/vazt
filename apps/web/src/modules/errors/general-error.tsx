'use client';
import { ServerCrash } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ErrorLayout } from './error-layout';
import { Button } from '@/components/ui/button';

interface GeneralErrorProps {
  minimal?: boolean;
  /** Retry handler — wired to the boundary's `reset` when used as a fallback. */
  onRetry?: () => void;
  className?: string;
  error?: Error;
}

export function GeneralError({
  className,
  minimal = false,
  onRetry,
  error,
}: GeneralErrorProps) {
  const router = useRouter();

  if (minimal) {
    return (
      <html lang="pt-BR">
        <body className="antialiased">
          <div className="flex flex-col items-center justify-center gap-2 text-center">
            <span className="font-medium">Ops! Algo deu errado {`:')`}</span>
            <p className="text-muted-foreground text-sm">
              Pedimos desculpas pelo inconveniente. Por favor, tente novamente
              mais tarde.
            </p>
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang="pt-BR">
      <body className="antialiased">
        <ErrorLayout
          code={500}
          icon={ServerCrash}
          title={`Ops! Algo deu errado :')`}
          description={
            <>
              Pedimos desculpas pelo inconveniente. <br /> Por favor, tente
              novamente mais tarde.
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
      </body>
    </html>
  );
}
