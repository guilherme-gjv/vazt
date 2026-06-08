'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  generateCodeVerifier,
  generateCodeChallenge,
  generateState,
} from '@/lib/utils/pkce';

const AUTH_BASE = process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3333';
const CLIENT_ID =
  process.env.NEXT_PUBLIC_CHAT_OAUTH_CLIENT_ID ?? 'chat-app-client';
const MCP_RESOURCE =
  process.env.NEXT_PUBLIC_MCP_SERVER_URL ?? 'http://localhost:8000/mcp';
const REDIRECT_URI =
  typeof window !== 'undefined'
    ? `${window.location.origin}/dashboard/chat`
    : 'http://localhost:3000/dashboard/chat';

const STORAGE_VERIFIER = 'chat_pkce_verifier';
const STORAGE_STATE = 'chat_pkce_state';

type OAuthChatState = {
  isAuthorized: boolean;
  isCheckingAuth: boolean;
  isExchanging: boolean;
  error: string | null;
  authorize: () => Promise<void>;
};

export function useOAuthChat(): OAuthChatState {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isExchanging, setIsExchanging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const exchangedRef = useRef(false);

  useEffect(() => {
    fetch('/api/chat/token')
      .then((res) => res.json())
      .then((data) => {
        setIsAuthorized(data.authorized);
      })
      .finally(() => setIsCheckingAuth(false));
  }, []);

  const exchangeCode = useCallback(
    async (code: string, returnedState: string) => {
      if (exchangedRef.current) return;
      exchangedRef.current = true;

      const storedState = sessionStorage.getItem(STORAGE_STATE);
      const verifier = sessionStorage.getItem(STORAGE_VERIFIER);

      if (!storedState || storedState !== returnedState) {
        setError('OAuth state mismatch. Please try again.');
        exchangedRef.current = false;
        return;
      }
      if (!verifier) {
        setError('PKCE verifier missing. Please try again.');
        exchangedRef.current = false;
        return;
      }

      setIsExchanging(true);
      setError(null);

      try {
        // BFF exchanges the code server-side and sets an HTTP-only cookie
        const res = await fetch('/api/chat/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            code,
            verifier,
            redirectUri: REDIRECT_URI,
            resource: MCP_RESOURCE,
          }),
        });

        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error ?? 'Authorization failed.');
        }

        setIsAuthorized(true);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Authorization failed.');
        exchangedRef.current = false;
      } finally {
        sessionStorage.removeItem(STORAGE_VERIFIER);
        sessionStorage.removeItem(STORAGE_STATE);
        setIsExchanging(false);
        const url = new URL(window.location.href);
        url.searchParams.delete('code');
        url.searchParams.delete('state');
        window.history.replaceState({}, '', url.toString());
      }
    },
    [],
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const state = params.get('state');
    if (code && state) {
      exchangeCode(code, state);
    }
  }, [exchangeCode]);

  const authorize = useCallback(async () => {
    setError(null);
    const verifier = generateCodeVerifier();
    const challenge = await generateCodeChallenge(verifier);
    const state = generateState();

    sessionStorage.setItem(STORAGE_VERIFIER, verifier);
    sessionStorage.setItem(STORAGE_STATE, state);

    const params = new URLSearchParams({
      client_id: CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      response_type: 'code',
      code_challenge: challenge,
      code_challenge_method: 'S256',
      scope: 'read write',
      state,
      resource: MCP_RESOURCE,
    });

    window.location.href = `${AUTH_BASE}/api/auth/oauth2/authorize?${params.toString()}`;
  }, []);

  return { isAuthorized, isCheckingAuth, isExchanging, error, authorize };
}
