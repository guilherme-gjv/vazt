'use client';

import React, { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { authClient } from '@/lib/auth';
import { FormField } from '@/components/molecules/FormField';
import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/atoms/Button';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const loginSchema = z.object({
  email: z.string().min(1, 'Email é obrigatório').email('Email inválido'),
  password: z.string().min(1, 'Senha é obrigatória'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const [isPending, startTransition] = useTransition();

  const onSubmit = async (data: LoginFormData) => {
    startTransition(async () => {
      const { error: authError } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      });

      if (authError) {
        toast(authError.message || 'Um erro ocorreu durante o login.', {
          role: 'alert',
        });
        return;
      }

      toast('Login realizado com sucesso! Redirecionando...', {
        role: 'alert',
      });
      const isOAuthFlow =
        searchParams.has('client_id') || searchParams.has('redirect_uri');
      if (!isOAuthFlow) {
        router.push('/dashboard');
        router.refresh();
      }
    });
  };

  //* render
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 md:p-8 shadow-sm space-y-6 animate-fade-in-up">
      <FormField id="email" label="Email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          placeholder="alice@example.com"
          {...register('email')}
          disabled={isSubmitting}
          className="bg-gray-50/50 border-gray-100 focus:bg-white transition-all"
        />
      </FormField>

      <FormField id="password" label="Senha" error={errors.password?.message}>
        <Input
          id="password"
          type="password"
          autoComplete="off"
          {...register('password')}
          disabled={isSubmitting || isPending}
          className="bg-gray-50/50 border-gray-100 focus:bg-white transition-all"
        />
      </FormField>

      <div className="pt-4">
        <Button
          type="button"
          className="w-full bg-orange-500 text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-all shadow-md shadow-orange-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleSubmit(onSubmit)}
          disabled={isSubmitting || isPending}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin inline" />
              Entrando...
            </>
          ) : (
            'Entrar'
          )}
        </Button>
      </div>
    </div>
  );
}
