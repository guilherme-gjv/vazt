import type { ConversationSummary } from '@/hooks/useConversationHistory';

export function getConversationPreview(
  conversation: ConversationSummary,
): string {
  const firstUserMsg = conversation.messages?.find((m) => m.role === 'user');
  if (!firstUserMsg) return 'Conversa vazia';
  const text = firstUserMsg.content?.trim();
  return text?.length > 48 ? text.slice(0, 48) + '…' : text;
}

export function getRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 1) return 'agora';
  if (diffMins < 60) return `${diffMins}min atrás`;
  if (diffHours < 24) return `${diffHours}h atrás`;
  if (diffDays === 1) return 'ontem';
  if (diffDays < 7) return `${diffDays} dias atrás`;

  return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
}
