'use client';
import { ShieldX } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';

import { ErrorLayout } from './error-layout';
import { authClient } from '@/lib/auth';
import { Button } from '@/components/ui/button';

export function ForbiddenError() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => authClient.signOut(),
    onSuccess() {
      router.push('/sign-in');
    },
  });

  return (
    <ErrorLayout
      code={403}
      icon={ShieldX}
      title="Acesso Negado"
      description={
        <>
          Você não tem permissão necessária <br />
          para visualizar este recurso.
        </>
      }
    >
      <Button variant="outline" onClick={() => mutate()} disabled={isPending}>
        Sair
      </Button>
      <Button onClick={() => router.back()}>
        Voltar para a página inicial
      </Button>
    </ErrorLayout>
  );
}
