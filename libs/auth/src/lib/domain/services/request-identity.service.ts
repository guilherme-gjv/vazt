export const REQUEST_IDENTITY_TOKEN = 'REQUEST_IDENTITY_TOKEN';

export interface IRequestIdentityService {
  /** Resolve a userId from a session cookie or OAuth2 Bearer token, or null if anonymous. */
  resolve(headers: Record<string, string>): Promise<string | null>;
}
