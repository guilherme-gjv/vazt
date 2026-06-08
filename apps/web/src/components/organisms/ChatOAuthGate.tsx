'use client';

import React from 'react';
import { Bot, FileText, Wrench, Loader2 } from 'lucide-react';
import { Button } from '@/components/atoms/Button';

type ChatOAuthGateProps = {
  onAuthorize: () => void;
  isLoading: boolean;
  error: string | null;
};

const PERMISSIONS = [
  { icon: FileText, text: 'Criar e publicar posts em seu nome' },
  { icon: Wrench, text: 'Usar ferramentas MCP conectadas à sua conta' },
  {
    icon: Bot,
    text: 'Agir como um agente de IA com acesso aos seus posts',
  },
];

export function ChatOAuthGate({
  onAuthorize,
  isLoading,
  error,
}: ChatOAuthGateProps) {
  return (
    <div className="bg-white w-full mx-auto rounded-2xl border border-gray-100 p-4 md:p-8 shadow-sm space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
          <Bot className="h-5 w-5 text-orange-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">
            Assistente do Blog
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-gray-700">
          Para usar o assistente de IA, você precisa autorizá-lo a:
        </p>
        <ul className="space-y-2">
          {PERMISSIONS.map(({ icon: Icon, text }) => (
            <li
              key={text}
              className="flex items-center gap-2 text-sm text-gray-600"
            >
              <Icon className="h-4 w-4 text-orange-400 flex-shrink-0" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 text-sm font-medium">
          {error}
        </div>
      )}

      <Button
        type="button"
        className="w-full bg-orange-500 text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-all shadow-md shadow-orange-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={onAuthorize}
        disabled={isLoading}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin inline" />
        ) : (
          'Autorizar'
        )}
      </Button>
    </div>
  );
}
