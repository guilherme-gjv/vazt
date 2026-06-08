'use client';

import { LockKeyhole } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ErrorLayout } from './error-layout';
import { authClient } from '@/lib/auth';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';

export function UnauthorizedError() {
  const router = useRouter();

  const { mutate, isPending } = useMutation({
    mutationFn: async () => authClient.signOut(),
    onSuccess() {
      router.push('/sign-in');
    },
  });

  return (
    <ErrorLayout
      code={401}
      icon={LockKeyhole}
      title="Acesso não autorizado"
      description="Por favor, faça login com as credenciais corretas para acessar esta página."
    >
      <Button variant="outline" onClick={() => router.back()}>
        Voltar
      </Button>
      <Button onClick={() => mutate()} disabled={isPending}>
        Entrar novamente
      </Button>
    </ErrorLayout>
  );
}
