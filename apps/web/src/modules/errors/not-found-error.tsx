'use client';
import { SearchX } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { ErrorLayout } from './error-layout';
import { Button } from '@/components/ui/button';

export function NotFoundError({
  title = 'Ops! Página não encontrada!',
  description = 'Parece que a página que você está procurando não existe ou pode ter sido removida.',
  className,
}: {
  title?: string;
  description?: string;
  className?: string;
}) {
  const router = useRouter();

  return (
    <ErrorLayout
      code={404}
      icon={SearchX}
      title={title}
      description={description}
      className={className}
    >
      <Button variant="outline" onClick={() => router.back()}>
        Voltar
      </Button>
      <Button onClick={() => router.push('/')}>
        Voltar para a página inicial
      </Button>
    </ErrorLayout>
  );
}
