'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import type { MessageSummary } from './useConversationHistory';

function getActivePath(
  msgs: MessageSummary[],
  selections: Map<string | null, string>,
): MessageSummary[] {
  if (msgs.length > 0 && msgs.every((m) => m.parentId === undefined)) {
    return [...msgs].sort(
      (a, b) => +new Date(a.createdAt) - +new Date(b.createdAt),
    );
  }

  const childrenOf = new Map<string | null, MessageSummary[]>();
  for (const m of msgs) {
    const key = m.parentId ?? null;
    if (!childrenOf.has(key)) childrenOf.set(key, []);
    childrenOf.get(key)!.push(m);
  }
  for (const [, children] of childrenOf) {
    children.sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
  }

  const path: MessageSummary[] = [];
  let current: string | null = null;
  while (true) {
    const children: MessageSummary[] = childrenOf.get(current) ?? [];
    if (!children.length) break;
    const selectedId = selections.get(current);
    const chosen: MessageSummary =
      children.find((c: MessageSummary) => c.id === selectedId) ??
      children.at(-1)!;
    path.push(chosen);
    current = chosen.id;
  }
  return path;
}

function toUIMessage(m: MessageSummary): UIMessage {
  return {
    id: m.id,
    role: m.role,
    parts: [{ type: 'text', text: m.content }],
  };
}

export type SendMessageOptions = {
  deleteFromParentId?: string | null;
};

export type ConversationState = {
  messages: ReturnType<typeof useChat>['messages'];
  storedMessages: MessageSummary[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (content: string, opts?: SendMessageOptions) => Promise<void>;
  selectBranch: (parentId: string | null, siblingId: string) => void;
  editTarget: { parentId: string | null; content: string } | null;
  startEdit: (msgId: string) => void;
  cancelEdit: () => void;
};

export function useConversation(
  storedMessages: MessageSummary[],
  conversationId?: string,
): ConversationState {
  const parentIdRef = useRef<string | null>(null);
  const deleteFromParentIdRef = useRef<string | null | undefined>(undefined);

  const [branchSelections, setBranchSelections] = useState<
    Map<string | null, string>
  >(new Map());

  const [editTarget, setEditTarget] = useState<{
    parentId: string | null;
    content: string;
  } | null>(null);

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: '/api/chat',
        body: () => ({
          parentId: parentIdRef.current,
          ...(deleteFromParentIdRef.current !== undefined && {
            deleteFromParentId: deleteFromParentIdRef.current,
          }),
        }),
      }),
    [],
  );

  const {
    messages,
    sendMessage: aiSendMessage,
    status,
    error,
    setMessages,
  } = useChat({ id: conversationId, transport });

  // Keep a ref so the sync effect doesn't re-run just because status changed —
  // that would overwrite streamed messages before the DB refresh arrives.
  const statusRef = useRef(status);
  statusRef.current = status;

  // Track the current message list so the sync effect can tell whether it would
  // be wiping an already-rendered conversation.
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  useEffect(() => {
    if (
      statusRef.current === 'streaming' ||
      statusRef.current === 'submitted'
    ) {
      return;
    }
    const path = getActivePath(storedMessages, branchSelections);
    const rendered = messagesRef.current;

    if (rendered.length > 0) {
      if (path.length === 0) return;
      const storedIds = new Set(storedMessages.map((m) => m.id));
      const lastRenderedUser = [...rendered]
        .reverse()
        .find((m) => m.role === 'user');
      if (lastRenderedUser && !storedIds.has(lastRenderedUser.id)) return;
    }

    setMessages(path.map(toUIMessage));
  }, [storedMessages, branchSelections, setMessages]);

  const sendMessage = useCallback(
    async (content: string, opts?: SendMessageOptions) => {
      deleteFromParentIdRef.current = opts?.deleteFromParentId;
      if (editTarget) {
        // Reset useChat to only the path up to the edited message's parent so
        // that aiSendMessage appends cleanly to that branch, removing the old
        // branch messages from the view during streaming.
        const currentPath = getActivePath(storedMessages, branchSelections);
        const pathToParent =
          editTarget.parentId === null
            ? []
            : currentPath.slice(
                0,
                currentPath.findIndex((m) => m.id === editTarget.parentId) + 1,
              );
        setMessages(pathToParent.map(toUIMessage));

        parentIdRef.current = editTarget.parentId;
        setBranchSelections((prev) => {
          const next = new Map(prev);
          next.delete(editTarget.parentId);
          return next;
        });
        setEditTarget(null);
      } else {
        parentIdRef.current = messages.at(-1)?.id ?? null;
      }
      await aiSendMessage({ text: content });
    },
    [
      editTarget,
      messages,
      storedMessages,
      branchSelections,
      aiSendMessage,
      setMessages,
    ],
  );

  const selectBranch = useCallback(
    (parentId: string | null, siblingId: string) => {
      setBranchSelections((prev) => new Map(prev).set(parentId, siblingId));
    },
    [],
  );

  const startEdit = useCallback(
    (msgId: string) => {
      const msg = storedMessages.find((m) => m.id === msgId);
      if (!msg) return;
      setEditTarget({ parentId: msg.parentId ?? null, content: msg.content });
    },
    [storedMessages],
  );

  const cancelEdit = useCallback(() => setEditTarget(null), []);

  return {
    messages,
    storedMessages,
    isLoading: status === 'submitted' || status === 'streaming',
    error: error?.message ?? null,
    sendMessage,
    selectBranch,
    editTarget,
    startEdit,
    cancelEdit,
  };
}
