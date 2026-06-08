'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Bot,
  X,
  Loader2,
  ArrowLeft,
  MessageSquarePlus,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { AnimatePresence, motion, Variants } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useApolloClient } from '@apollo/client/react';
import { useSession } from '@/lib/auth/auth-client';
import { useOAuthChat } from '@/hooks/useOAuthChat';
import {
  useConversationHistory,
  type ConversationSummary,
} from '@/hooks/useConversationHistory';
import { ChatInterface } from '@/components/organisms/ChatInterface';
import { ChatOAuthGate } from '@/components/organisms/ChatOAuthGate';
import {
  getConversationPreview,
  getRelativeDate,
} from '@/lib/utils/conversation';

/* ─── Skeleton loader for list items ─── */

function SkeletonItem() {
  return (
    <div className="px-4 py-3 animate-pulse">
      <div className="h-3 bg-gray-100 rounded w-4/5 mb-2" />
      <div className="h-2.5 bg-gray-100 rounded w-1/3" />
    </div>
  );
}

/* ─── Conversation list view ─── */

type ConversationListProps = {
  conversations: ConversationSummary[];
  isLoading: boolean;
  onSelect: (conv: ConversationSummary) => void;
};

function ConversationList({
  conversations,
  isLoading,
  onSelect,
}: ConversationListProps) {
  if (isLoading && conversations.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto">
        <SkeletonItem />
        <SkeletonItem />
        <SkeletonItem />
        <SkeletonItem />
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-50">
          <MessageSquare className="h-6 w-6 text-gray-300" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500">
            Nenhuma conversa ainda
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Inicie uma nova conversa clicando no botão acima
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {conversations.map((conv) => (
        <button
          key={conv.id}
          type="button"
          onClick={() => onSelect(conv)}
          className="w-full text-left px-4 py-3 transition-all hover:bg-orange-50/60 group border-b border-gray-50 last:border-b-0"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 group-hover:bg-orange-100 transition-colors flex-shrink-0 mt-0.5">
              <MessageSquare className="h-3.5 w-3.5 text-gray-400 group-hover:text-orange-500 transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs leading-relaxed text-gray-700 group-hover:text-gray-900 truncate font-medium transition-colors">
                {getConversationPreview(conv)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <Clock className="h-2.5 w-2.5 text-gray-300" />
                <span className="text-[11px] text-gray-400">
                  {getRelativeDate(conv.updatedAt)}
                </span>
                <span className="text-[11px] text-gray-300 mx-1">·</span>
                <span className="text-[11px] text-gray-400">
                  {conv.messages?.length ?? 0} msgs
                </span>
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

type FloatingView = 'list' | 'chat';

function FloatingChatPanel() {
  const { isAuthorized, isCheckingAuth, isExchanging, error, authorize } =
    useOAuthChat();
  const { data: session } = useSession();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const apolloClient = useApolloClient();

  const handlePostCreated = useCallback(() => {
    apolloClient.refetchQueries({
      include: ['GetPosts', 'GetPostsByCategory'],
    });
  }, [apolloClient]);

  const {
    conversations,
    isLoading: isLoadingHistory,
    refresh,
  } = useConversationHistory(isAuthorized ? userId : undefined);

  const [view, setView] = useState<FloatingView>('list');
  const [activeConversation, setActiveConversation] =
    useState<ConversationSummary | null>(null);
  const [chatId, setChatId] = useState<string>(() => crypto.randomUUID());

  useEffect(() => {
    const updated = conversations.find((c) => c.id === chatId);
    if (updated) {
      setActiveConversation(updated);
    }
  }, [conversations, chatId]);

  const handleNewChat = useCallback(() => {
    setActiveConversation(null);
    setChatId(crypto.randomUUID());
    setView('chat');
  }, []);

  const handleSelectConversation = useCallback((conv: ConversationSummary) => {
    setActiveConversation(conv);
    setChatId(conv.id);
    setView('chat');
  }, []);

  const handleBackToList = useCallback(() => {
    refresh();
    setView('list');
  }, [refresh]);

  if (isExchanging) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <Loader2 className="h-5 w-5 animate-spin text-orange-500" />
        <p className="text-xs text-gray-500">Completando autorização…</p>
      </div>
    );
  }

  if (isCheckingAuth) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-5 w-5 animate-spin text-orange-400" />
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="p-4 h-full overflow-y-auto">
        <ChatOAuthGate
          onAuthorize={authorize}
          isLoading={isExchanging}
          error={error}
        />
      </div>
    );
  }

  const slideVariants = {
    enterFromRight: { x: '100%', opacity: 0 },
    enterFromLeft: { x: '-100%', opacity: 0 },
    center: { x: 0, opacity: 1 },
    exitToLeft: { x: '-100%', opacity: 0 },
    exitToRight: { x: '100%', opacity: 0 },
  };

  return (
    <div className="flex flex-col h-full">
      {/* Dynamic header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-100 flex-shrink-0">
        {view === 'chat' ? (
          <button
            type="button"
            onClick={handleBackToList}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors rounded-lg px-2 py-1.5 hover:bg-gray-50"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Conversas
          </button>
        ) : (
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide px-1">
            Histórico
          </span>
        )}
        <button
          type="button"
          onClick={handleNewChat}
          className="flex items-center gap-1.5 text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors rounded-lg px-2 py-1.5 hover:bg-orange-50"
        >
          <MessageSquarePlus className="h-3.5 w-3.5" />
          Nova
        </button>
      </div>

      {/* Animated view switcher */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          {view === 'list' ? (
            <motion.div
              key="list"
              className="absolute inset-0 flex flex-col"
              initial="enterFromLeft"
              animate="center"
              exit="exitToLeft"
              variants={slideVariants}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            >
              <ConversationList
                conversations={conversations}
                isLoading={isLoadingHistory}
                onSelect={handleSelectConversation}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`chat-${chatId}`}
              className="absolute inset-0 flex flex-col"
              initial="enterFromRight"
              animate="center"
              exit="exitToRight"
              variants={slideVariants}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            >
              <ChatInterface
                key={chatId}
                storedMessages={activeConversation?.messages ?? []}
                conversationId={chatId}
                onChatComplete={refresh}
                onPostCreated={handlePostCreated}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const wobbleVariants: Variants = {
  wobble: {
    rotate: [0, -6, 5, -4, 3, 0],
    transition: {
      duration: 1.5,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatDelay: 1.5,
    },
  },
  none: {
    rotate: 0,
  },
};

export function FloatingChat() {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (isPending || !session) return null;
  if (pathname?.startsWith('/dashboard/chat')) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            key="panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
            className="w-[380px] h-[560px] rounded-2xl shadow-2xl border border-gray-100 bg-white overflow-hidden flex flex-col"
            style={{ transformOrigin: 'bottom right' }}
          >
            {/* Panel header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 flex-shrink-0 bg-white">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-50">
                  <Bot className="h-4 w-4 text-orange-500" />
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  Assistente de IA
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Fechar chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Panel body */}
            <div className="flex-1 min-h-0">
              <FloatingChatPanel />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        variants={wobbleVariants}
        animate={open ? 'none' : 'wobble'}
        style={{ transformOrigin: 'bottom center' }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-200 hover:bg-orange-600 transition-colors"
        aria-label="Abrir assistente de IA"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="bot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Bot className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
