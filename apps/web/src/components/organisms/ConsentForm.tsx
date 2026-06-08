'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { authClient } from '@/lib/auth';
import { Button } from '@/components/atoms/Button';
import { Loader2, ShieldCheck } from 'lucide-react';

const SCOPE_LABELS: Record<string, string> = {
  openid: 'Verify your identity',
  profile: 'Read your name and profile picture',
  email: 'Read your email address',
  offline_access: 'Stay signed in (refresh token)',
};

type ClientInfo = {
  name?: string | null;
  icon?: string | null;
  uri?: string | null;
};

export function ConsentForm() {
  const searchParams = useSearchParams();
  const clientId = searchParams.get('client_id') ?? '';
  const scopeParam = searchParams.get('scope') ?? '';
  const scopes = scopeParam ? scopeParam.split(' ').filter(Boolean) : [];

  const [clientInfo, setClientInfo] = useState<ClientInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // authClient is cast broadly in auth-client.ts; access plugin methods via any
  const oauthClient = authClient as any;

  useEffect(() => {
    if (!clientId) {
      setIsLoading(false);
      return;
    }
    oauthClient.oauth2
      .publicClient({ query: { client_id: clientId } })
      .then(
        ({
          data,
          error: err,
        }: {
          data: ClientInfo | null;
          error: { message?: string } | null;
        }) => {
          if (err) {
            setError('Could not load application details.');
          } else {
            setClientInfo(data);
          }
        },
      )
      .finally(() => setIsLoading(false));
  }, [clientId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleConsent = async (accept: boolean) => {
    setIsSubmitting(true);
    setError(null);
    const { error: err } = await oauthClient.oauth2.consent({ accept });
    if (err) {
      setError(err.message ?? 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
    // On success Better Auth handles the redirect automatically
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm flex justify-center animate-fade-in-up">
        <Loader2 className="h-6 w-6 animate-spin text-orange-500" />
      </div>
    );
  }

  if (!clientId) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm animate-fade-in-up">
        <p className="text-sm text-gray-500 text-center">
          No authorization request found. Please initiate the flow from the
          application.
        </p>
      </div>
    );
  }

  const appName = clientInfo?.name ?? clientId;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 md:p-8 shadow-sm space-y-6 animate-fade-in-up">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
          <ShieldCheck className="h-5 w-5 text-orange-500" />
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">{appName}</p>
          {clientInfo?.uri && (
            <p className="text-xs text-gray-400">{clientInfo.uri}</p>
          )}
        </div>
      </div>

      {scopes.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-gray-700">
            This application is requesting permission to:
          </p>
          <ul className="space-y-2">
            {scopes.map((scope) => (
              <li
                key={scope}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                {SCOPE_LABELS[scope] ?? scope}
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          className="flex-1 bg-orange-500 text-white font-bold py-3 rounded-full hover:bg-orange-600 transition-all shadow-md shadow-orange-100 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => handleConsent(true)}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 animate-spin inline" />
          ) : (
            'Allow'
          )}
        </Button>
        <Button
          type="button"
          className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-full hover:bg-gray-200 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => handleConsent(false)}
          disabled={isSubmitting}
        >
          Deny
        </Button>
      </div>
    </div>
  );
}
