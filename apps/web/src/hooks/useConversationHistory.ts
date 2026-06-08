'use client';

import { useState, useEffect, useCallback } from 'react';

export type MessageSummary = {
  id: string;
  parentId?: string | null;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  createdPostId?: string;
  createdCategoryId?: string;
};

export type ConversationSummary = {
  id: string;
  userId: string;
  messages: MessageSummary[];
  createdAt: string;
  updatedAt: string;
};

type ConversationHistoryState = {
  conversations: ConversationSummary[];
  isLoading: boolean;
  refresh: () => void;
};

export function useConversationHistory(
  userId: string | undefined,
): ConversationHistoryState {
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchHistory = useCallback(async () => {
    if (!userId) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/chat?userId=${encodeURIComponent(userId)}`);
      if (res.ok) {
        const data = await res.json();

        setConversations(
          Array.isArray(data)
            ? [...data].sort(
                (a, b) =>
                  new Date(b.updatedAt).getTime() -
                  new Date(a.updatedAt).getTime(),
              )
            : [],
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  return { conversations, isLoading, refresh: fetchHistory };
}
