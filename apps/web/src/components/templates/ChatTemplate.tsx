'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Menu } from 'lucide-react';
import { useSession } from '@/lib/auth/auth-client';
import { useOAuthChat } from '@/hooks/useOAuthChat';
import {
  useConversationHistory,
  type ConversationSummary,
} from '@/hooks/useConversationHistory';
import { SiteHeader } from '@/components/organisms/SiteHeader';
import { PageHeader } from '@/components/molecules/PageHeader';
import { ChatOAuthGate } from '@/components/organisms/ChatOAuthGate';
import { ChatInterface } from '@/components/organisms/ChatInterface';
import { ChatSidebar } from '@/components/organisms/ChatSidebar';
import clsx from 'clsx';

export function ChatTemplate() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { isAuthorized, isCheckingAuth, isExchanging, error, authorize } =
    useOAuthChat();

  const userId = (session?.user as { id?: string } | undefined)?.id;
  const {
    conversations,
    isLoading: isLoadingHistory,
    refresh,
  } = useConversationHistory(isAuthorized ? userId : undefined);

  const [activeConversation, setActiveConversation] =
    useState<ConversationSummary | null>(null);
  const [chatId, setChatId] = useState<string>(() => crypto.randomUUID());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const updated = conversations.find((c) => c.id === chatId);
    if (updated) {
      setActiveConversation(updated);
    }
  }, [conversations, chatId]);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace('/login');
    }
  }, [isPending, session, router]);

  if (isPending) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
      </div>
    );
  }

  if (isExchanging) {
    return (
      <div className="min-h-screen bg-gray-50/50 flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
        <p className="text-sm text-gray-500">Completing authorization…</p>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="h-screen overflow-hidden bg-gray-50/50 flex flex-col">
      <SiteHeader />
      <div className="flex flex-1 min-h-0">
        {isAuthorized && (
          <ChatSidebar
            conversations={conversations}
            isLoading={isLoadingHistory}
            activeId={activeConversation?.id ?? null}
            onSelect={(conv) => {
              setActiveConversation(conv);
              setChatId(conv.id);
              setSidebarOpen(false);
            }}
            onNewChat={() => {
              setActiveConversation(null);
              setChatId(crypto.randomUUID());
              setSidebarOpen(false);
            }}
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />
        )}
        <main
          className={clsx('flex-1 flex flex-col min-h-0 min-w-0 px-4 py-6', {
            'max-w-6xl mx-auto !py-16': isCheckingAuth || !isAuthorized,
          })}
        >
          <PageHeader
            title="Assistente de IA"
            subtitle="Crie e publique posts conversando no chat"
            action={
              isAuthorized ? (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl text-gray-500 hover:bg-gray-100 transition-colors"
                  aria-label="Abrir menu"
                >
                  <Menu className="h-5 w-5" />
                </button>
              ) : undefined
            }
          />

          {isCheckingAuth ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
            </div>
          ) : !isAuthorized ? (
            <div className="max-w-sm mx-auto w-full">
              <ChatOAuthGate
                onAuthorize={authorize}
                isLoading={isExchanging}
                error={error}
              />
            </div>
          ) : (
            <div className="flex-1 min-h-0 flex flex-col">
              <ChatInterface
                key={chatId}
                storedMessages={activeConversation?.messages ?? []}
                conversationId={chatId}
                onChatComplete={refresh}
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
