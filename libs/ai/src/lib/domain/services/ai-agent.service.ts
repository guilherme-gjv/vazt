import { UIMessage } from 'ai';

export const AI_AGENT_TOKEN = Symbol('IAiAgentService');

export interface IAiAgentService {
  chat(
    userId: string,
    messages: UIMessage[],
    token: string,
  ): AsyncIterable<any>;
}
