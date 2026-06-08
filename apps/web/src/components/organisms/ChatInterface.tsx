'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useConversation } from '@/hooks/useConversation';
import type { MessageSummary } from '@/hooks/useConversationHistory';
import { useShowTypingIndicator } from '@/hooks/useShowTypingIndicator';
import {
  creationBadgeLabel,
  detectToolResult,
  extractCreatedPostId,
  resolveCreatedPostId,
  partsContainCreatedPost,
} from '@/lib/utils/toolCallResult';
import type { UIMessage } from 'ai';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  GitBranch,
  Loader2,
  Pencil,
  Send,
  Trash2,
  Wrench,
  X,
  XCircle,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { NextLink } from '../atoms/NextLink';

function ViewCreatedPostButton({ postId }: { postId: string | number }) {
  return (
    <NextLink
      href={`/posts/${postId}`}
      className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-orange-600"
    >
      <Eye className="h-3.5 w-3.5" />
      Visualizar post criado
    </NextLink>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 self-start max-w-[80%]">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 flex-shrink-0">
        <Bot className="h-4 w-4 text-gray-500" />
      </div>
      <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex gap-1 items-center h-4">
          <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:0ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:150ms]" />
          <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:300ms]" />
        </div>
      </div>
    </div>
  );
}

type DynamicToolPart = {
  type: 'dynamic-tool';
  toolName: string;
  toolCallId: string;
  state: string;
  input?: Record<string, unknown>;
  output?: string;
};

function ToolCallPart({ part }: { part: DynamicToolPart }) {
  const [open, setOpen] = useState(false);
  const isDone = part.state === 'output-available';
  const args = part.input;
  let result: unknown = undefined;
  if (isDone && part.output) {
    try {
      result = JSON.parse(part.output);
    } catch {
      result = part.output;
    }
  }

  const toolResult = isDone ? detectToolResult(result) : null;
  const successBadge =
    toolResult === 'success' ? creationBadgeLabel(part.toolName) : null;
  const createdPostId =
    toolResult === 'success' ? extractCreatedPostId(result) : null;

  const toolVariants = {
    hidden: { opacity: 0, x: -12, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.22,
        ease: [0.34, 1.3, 0.64, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <motion.div
      className="flex items-start gap-2 my-1"
      variants={toolVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 flex-shrink-0 mt-1.5">
        {isDone ? (
          <CheckCircle2 className="h-3 w-3 text-orange-500" />
        ) : (
          <Clock className="h-3 w-3 text-orange-400 animate-pulse" />
        )}
      </div>
      <motion.div
        className="flex-1 rounded-xl border border-orange-100 bg-orange-50 overflow-hidden"
        animate={
          isDone
            ? {
                borderColor: 'rgb(254, 243, 199)',
                backgroundColor: 'rgb(254, 250, 235)',
              }
            : {
                borderColor: [
                  'rgb(254, 215, 170)',
                  'rgb(253, 186, 116)',
                  'rgb(254, 215, 170)',
                ],
                backgroundColor: [
                  'rgb(255, 247, 237)',
                  'rgb(254, 243, 199)',
                  'rgb(255, 247, 237)',
                ],
              }
        }
        transition={
          isDone
            ? { duration: 0.3 }
            : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between px-3 py-2 text-left"
        >
          <div className="flex items-center gap-1.5 text-xs font-medium text-orange-700">
            <Wrench className="h-3 w-3" />
            <span>{part.toolName}</span>
            {successBadge && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-semibold">
                <CheckCircle2 className="h-2.5 w-2.5" />
                {successBadge}
              </span>
            )}
            {toolResult === 'error' && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-semibold">
                <XCircle className="h-2.5 w-2.5" />
                Failed
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-3 w-3 text-orange-400" />
          </motion.div>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
              style={{ overflow: 'hidden' }}
            >
              <div className="px-3 pb-3 text-xs">
                {args && Object.keys(args).length > 0 && (
                  <div className="text-gray-500 font-mono break-all whitespace-pre-wrap">
                    {JSON.stringify(args, null, 2)}
                  </div>
                )}
                {isDone && result != null && (
                  <div className="mt-1 pt-1 border-t border-orange-100 text-gray-600 font-mono break-all whitespace-pre-wrap">
                    {typeof result === 'string'
                      ? result
                      : JSON.stringify(result, null, 2)}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {createdPostId != null && (
          <div className="px-3 pb-3">
            <ViewCreatedPostButton postId={createdPostId} />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

type BranchNavProps = {
  current: number;
  total: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
};

function BranchNav({
  current,
  total,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: BranchNavProps) {
  return (
    <div className="flex items-center gap-0.5 mt-1.5 select-none">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        className="h-5 w-5 flex items-center justify-center rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous version"
      >
        <ChevronLeft className="h-3 w-3 text-gray-400" />
      </button>
      <span className="text-[11px] text-gray-400 tabular-nums w-7 text-center">
        {current}/{total}
      </span>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        className="h-5 w-5 flex items-center justify-center rounded hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Next version"
      >
        <ChevronRight className="h-3 w-3 text-gray-400" />
      </button>
    </div>
  );
}

type SiblingInfo = {
  index: number;
  count: number;
  onPrev: () => void;
  onNext: () => void;
};

function MessageBubble({
  message,
  isStreaming,
  onEdit,
  siblings,
  createdPostId,
}: {
  message: UIMessage;
  isStreaming?: boolean;
  onEdit?: () => void;
  siblings?: SiblingInfo;
  createdPostId?: string;
}) {
  const isUser = message.role === 'user';
  const parts = message.parts ?? [];

  const bubbleVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.28,
        ease: [0.34, 1.3, 0.64, 1] as [number, number, number, number],
      },
    },
  };

  if (isUser) {
    const text = parts
      .filter((p) => p.type === 'text')
      .map((p) => (p.type === 'text' ? p.text : ''))
      .join('');
    return (
      <motion.div
        className="flex justify-end items-start gap-2 group"
        variants={bubbleVariants}
        initial="hidden"
        animate="visible"
      >
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="mt-1 opacity-0 group-hover:opacity-100 h-6 w-6 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-all flex-shrink-0"
            aria-label="Edit message"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
        )}
        <div className="flex flex-col items-end">
          <div className="bg-orange-500 text-white rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%] min-w-[4rem] text-sm leading-relaxed whitespace-pre-wrap break-words">
            {text}
          </div>
          {siblings && siblings.count > 1 && (
            <BranchNav
              current={siblings.index + 1}
              total={siblings.count}
              canPrev={siblings.index > 0}
              canNext={siblings.index < siblings.count - 1}
              onPrev={siblings.onPrev}
              onNext={siblings.onNext}
            />
          )}
        </div>
      </motion.div>
    );
  }

  const lastTextIndex = parts.reduce(
    (last, p, i) => (p.type === 'text' ? i : last),
    -1,
  );

  return (
    <motion.div
      className="flex items-end gap-2 self-start max-w-[80%]"
      variants={bubbleVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 flex-shrink-0">
        <Bot className="h-4 w-4 text-gray-500" />
      </div>
      <div className="flex flex-col gap-1 min-w-0">
        {parts.map((part, i) => {
          if (part.type === 'text' && part.text) {
            const showCursor = isStreaming && i === lastTextIndex;
            return (
              <div
                key={i}
                className={`bg-gray-100 text-gray-800 rounded-2xl rounded-bl-sm px-4 py-3 text-sm leading-relaxed prose prose-sm max-w-none break-words [overflow-wrap:anywhere]${showCursor ? ' animate-streaming' : ''}`}
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {part.text}
                </ReactMarkdown>
              </div>
            );
          }

          if (part.type === 'dynamic-tool') {
            return (
              <ToolCallPart key={i} part={part as unknown as DynamicToolPart} />
            );
          }
          return null;
        })}
        {createdPostId && (
          <ViewCreatedPostButton postId={resolveCreatedPostId(createdPostId)} />
        )}
        {siblings && siblings.count > 1 && (
          <BranchNav
            current={siblings.index + 1}
            total={siblings.count}
            canPrev={siblings.index > 0}
            canNext={siblings.index < siblings.count - 1}
            onPrev={siblings.onPrev}
            onNext={siblings.onNext}
          />
        )}
      </div>
    </motion.div>
  );
}

type ChatInterfaceProps = {
  storedMessages?: MessageSummary[];
  conversationId?: string;
  onChatComplete?: () => void;
  onPostCreated?: () => void;
};

export function ChatInterface({
  storedMessages = [],
  conversationId,
  onChatComplete,
  onPostCreated,
}: ChatInterfaceProps) {
  const {
    messages,
    storedMessages: allStored,
    isLoading,
    error,
    sendMessage,
    selectBranch,
    editTarget,
    startEdit,
    cancelEdit,
  } = useConversation(storedMessages, conversationId);

  const [input, setInput] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingContent, setPendingContent] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const wasLoadingRef = useRef(false);

  const showTypingIndicator = useShowTypingIndicator(isLoading, messages);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  useEffect(() => {
    if (wasLoadingRef.current && !isLoading) {
      onChatComplete?.();
      const lastAssistant = [...messages]
        .reverse()
        .find((m) => m.role === 'assistant');
      if (lastAssistant && partsContainCreatedPost(lastAssistant.parts)) {
        onPostCreated?.();
      }
    }
    wasLoadingRef.current = isLoading;
  }, [isLoading, onChatComplete, onPostCreated, messages]);

  // Pre-fill the textarea when an edit is started.
  useEffect(() => {
    if (editTarget) {
      setInput(editTarget.content);
      textareaRef.current?.focus();
    }
  }, [editTarget]);

  const doSend = async (content: string) => {
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    await sendMessage(content);
  };

  const handleSend = async () => {
    const content = input.trim();
    if (!content || isLoading) return;
    if (editTarget) {
      setPendingContent(content);
      setConfirmOpen(true);
      return;
    }
    await doSend(content);
  };

  const handleJustEdit = async () => {
    setConfirmOpen(false);
    if (!pendingContent) return;
    const content = pendingContent;
    setPendingContent(null);
    await doSend(content);
  };

  const handleEditAndDelete = async () => {
    setConfirmOpen(false);
    if (!pendingContent) return;
    const content = pendingContent;
    const deleteFromParentId = editTarget?.parentId ?? null;
    setPendingContent(null);
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
    await sendMessage(content, { deleteFromParentId });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 160)}px`;
  };

  const handleCancelEdit = () => {
    cancelEdit();
    setInput('');
  };

  // Build a sorted sibling list for a given message.
  function getSiblings(msgId: string): MessageSummary[] {
    const stored = allStored.find((m) => m.id === msgId);
    if (!stored) return [];
    return allStored
      .filter((m) => (m.parentId ?? null) === (stored.parentId ?? null))
      .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-fade-in-up">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-4 min-h-0">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-12">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50">
              <Bot className="h-6 w-6 text-orange-400" />
            </div>
            <p className="text-sm font-semibold text-gray-700">
              Pronto para criar seu próximo post!
            </p>
            <p className="text-xs text-gray-400 max-w-xs">
              Me diga sobre o que você quer escrever. Eu gerarei o conteúdo e
              publicarei diretamente no seu blog.
            </p>
          </div>
        )}

        {messages.map((message, i) => {
          const siblings = getSiblings(message.id);
          const siblingIdx = siblings.findIndex((m) => m.id === message.id);
          const stored = allStored.find((m) => m.id === message.id);

          const siblingInfo: SiblingInfo | undefined =
            siblings.length > 1
              ? {
                  index: siblingIdx,
                  count: siblings.length,
                  onPrev: () =>
                    selectBranch(
                      stored?.parentId ?? null,
                      siblings[siblingIdx - 1].id,
                    ),
                  onNext: () =>
                    selectBranch(
                      stored?.parentId ?? null,
                      siblings[siblingIdx + 1].id,
                    ),
                }
              : undefined;

          return (
            <MessageBubble
              key={message.id}
              message={message}
              isStreaming={
                isLoading &&
                i === messages.length - 1 &&
                message.role === 'assistant'
              }
              onEdit={
                message.role === 'user'
                  ? () => startEdit(message.id)
                  : undefined
              }
              siblings={siblingInfo}
              createdPostId={stored?.createdPostId}
            />
          );
        })}

        {showTypingIndicator && <TypingIndicator />}

        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-xl border border-red-100 text-xs font-medium">
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Edit mode banner */}
      <AnimatePresence>
        {editTarget && (
          <motion.div
            key="edit-banner"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-shrink-0 overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 md:px-6 py-2 bg-orange-50 border-t border-orange-100">
              <div className="flex items-center gap-1.5 text-xs text-orange-700">
                <Pencil className="h-3 w-3" />
                <span>Editando Mensagem</span>
              </div>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="h-5 w-5 flex items-center justify-center rounded hover:bg-orange-100 transition-colors text-orange-500"
                aria-label="Cancel edit"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input area */}
      <div className="flex-shrink-0 border-t border-gray-100 px-4 md:px-6 py-4">
        <div className="flex items-end gap-3">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder="Sobre o que você quer escrever?"
            disabled={isLoading}
            rows={1}
            className="flex-1 resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-orange-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            style={{ minHeight: '44px' }}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white hover:bg-orange-600 active:scale-95 transition-all shadow-sm shadow-orange-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:scale-100"
            aria-label="Send message"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </button>
        </div>
        <p className="mt-2 text-xs text-gray-400 text-center">
          Enter para enviar · Shift+Enter para pular linha
        </p>
      </div>

      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent showCloseButton>
          <DialogHeader>
            <DialogTitle>Editar mensagem</DialogTitle>
            <DialogDescription>
              O que você quer fazer com as respostas anteriores?
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-2 mt-1">
            <button
              type="button"
              onClick={handleJustEdit}
              className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-left transition-colors hover:border-orange-200 hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300"
            >
              <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-orange-100 group-hover:bg-orange-200 transition-colors">
                <GitBranch className="h-4 w-4 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Apenas Editar
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  Cria uma nova ramificação mantendo o histórico anterior
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={handleEditAndDelete}
              className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 text-left transition-colors hover:border-red-200 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            >
              <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-red-100 group-hover:bg-red-200 transition-colors">
                <Trash2 className="h-4 w-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Editar e Deletar Modificações
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  Substitui o histórico anterior pela nova resposta. Deleta
                  todos os posts e categorias criados.
                </p>
              </div>
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
