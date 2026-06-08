export const SUBGRAPH_CREDENTIALS_TOKEN = 'SUBGRAPH_CREDENTIALS_TOKEN';

export interface MutableHeaders {
  set(name: string, value: string): void;
}

export interface ISubgraphCredentialsService {
  apply(
    subgraph: string,
    userId: string | null,
    headers: Record<string, string>,
    outbound: MutableHeaders | undefined,
  ): Promise<void>;
}
