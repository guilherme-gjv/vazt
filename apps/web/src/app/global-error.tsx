'use client';

import { ServerCrash } from 'lucide-react';

import './global.css';
import { ErrorLayout } from '@/modules/errors/error-layout';
import { Button } from '@/components/ui/button';

/**
 * `global-error` replaces the root layout, so it must render its own
 * `<html>`/`<body>` and import the global stylesheet itself (the layout's
 * import no longer applies). Light theme tokens live on `:root`, so shadcn
 * components render correctly without the next-themes provider. Navigation is
 * done with `window.location` since the app router tree is unavailable here.
 * Sentry capture is preserved.
 */
export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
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
        >
          <Button
            variant="outline"
            onClick={() => {
              window.location.href = '/';
            }}
          >
            Voltar para o início
          </Button>
          <Button onClick={() => window.location.reload()}>
            Tentar novamente
          </Button>
        </ErrorLayout>
      </body>
    </html>
  );
}
