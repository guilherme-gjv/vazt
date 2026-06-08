import type { UIMessage } from 'ai';

export function useLoadingIndicator(
  isLoading: boolean,
  messages: UIMessage[],
): 'typing' | 'activity' | null {
  const last = messages.at(-1);
  const parts = last?.parts ?? [];
  const lastPart = parts.at(-1);

  const streamingText = last?.role === 'assistant' && lastPart?.type === 'text';
  const hasTools = parts.some((p) => p.type === 'dynamic-tool');

  if (!isLoading || streamingText) return null;
  if (hasTools) return 'activity';
  return 'typing';
}

export function useShowTypingIndicator(
  isLoading: boolean,
  messages: UIMessage[],
): boolean {
  return useLoadingIndicator(isLoading, messages) === 'typing';
}
