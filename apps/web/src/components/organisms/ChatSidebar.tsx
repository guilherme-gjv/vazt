'use client';

import React from 'react';
import { MessageSquarePlus, MessageSquare, X } from 'lucide-react';
import type { ConversationSummary } from '@/hooks/useConversationHistory';
import {
  getConversationPreview,
  getRelativeDate,
} from '@/lib/utils/conversation';

function SkeletonItem() {
  return (
    <div className="px-3 py-3 animate-pulse">
      <div className="h-3 bg-gray-100 rounded w-4/5 mb-2" />
      <div className="h-2.5 bg-gray-100 rounded w-1/3" />
    </div>
  );
}

type ChatSidebarProps = {
  conversations: ConversationSummary[];
  isLoading: boolean;
  activeId: string | null;
  onSelect: (conversation: ConversationSummary) => void;
  onNewChat: () => void;
  isOpen: boolean;
  onClose: () => void;
};

export function ChatSidebar({
  conversations,
  isLoading,
  activeId,
  onSelect,
  onNewChat,
  isOpen,
  onClose,
}: ChatSidebarProps) {
  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 z-30 bg-black/40 transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />
    <aside className={`
      fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-100 flex flex-col overflow-hidden
      transition-transform duration-300 ease-in-out
      md:static md:z-auto md:translate-x-0
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="p-3 border-b border-gray-100 flex items-center gap-2">
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center justify-center gap-2 flex-1 rounded-xl bg-orange-500 hover:bg-orange-600 active:scale-95 text-white text-sm font-medium px-3 py-2.5 transition-all shadow-sm shadow-orange-200"
        >
          <MessageSquarePlus className="h-4 w-4" />
          Nova conversa
        </button>
        <button
          type="button"
          onClick={onClose}
          className="md:hidden flex-shrink-0 flex h-9 w-9 items-center justify-center rounded-xl text-gray-400 hover:bg-gray-100 transition-colors"
          aria-label="Fechar menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="px-3 pt-3 pb-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          Histórico
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isLoading && conversations.length === 0 && (
          <div>
            <SkeletonItem />
            <SkeletonItem />
            <SkeletonItem />
          </div>
        )}

        {!isLoading && conversations.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center gap-2">
            <MessageSquare className="h-7 w-7 text-gray-200" />
            <p className="text-xs text-gray-400">Nenhum histórico ainda</p>
          </div>
        )}

        {conversations.map((conv) => {
          const isActive = conv.id === activeId;
          return (
            <button
              key={conv.id}
              type="button"
              onClick={() => onSelect(conv)}
              className={`w-full text-left px-3 py-3 transition-colors border-l-2 ${
                isActive
                  ? 'bg-orange-50 border-l-orange-500'
                  : 'border-l-transparent hover:bg-gray-50'
              }`}
            >
              <p
                className={`text-xs leading-relaxed truncate ${
                  isActive ? 'text-orange-700 font-medium' : 'text-gray-700'
                }`}
              >
                {getConversationPreview(conv)}
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {getRelativeDate(conv.updatedAt)}
              </p>
            </button>
          );
        })}
      </div>
    </aside>
    </>
  );
}
