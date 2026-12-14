'use client';

import { useEffect, useRef, useState } from 'react';
import { appConfig } from '@/lib/config';

/** The parts of Google Identity Services (accounts.google.com/gsi/client) used here. */
interface GoogleIdApi {
  initialize(config: {
    client_id: string;
    callback: (response: { credential: string }) => void;
    nonce: string;
    login_hint?: string;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
    context?: 'signin' | 'signup' | 'use';
  }): void;
  renderButton(
    parent: HTMLElement,
    options: {
      type?: 'standard';
      theme?: 'outline' | 'filled_blue';
      size?: 'large';
      text?: 'continue_with' | 'signup_with' | 'signin_with';
      shape?: 'pill';
      logo_alignment?: 'left' | 'center';
      width?: number;
    },
  ): void;
}

declare global {
  interface Window {
    google?: { accounts: { id: GoogleIdApi } };
  }
}

const GSI_SRC = 'https://accounts.google.com/gsi/client';
let gsiLoading: Promise<GoogleIdApi> | null = null;

function loadGoogleIdentity(): Promise<GoogleIdApi> {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id);
  gsiLoading ??= new Promise<GoogleIdApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = GSI_SRC;
    script.async = true;
    script.onload = () =>
      window.google?.accounts?.id
        ? resolve(window.google.accounts.id)
        : reject(new Error('Google sign-in didn’t load.'));
    script.onerror = () => {
      gsiLoading = null;
      script.remove();
      reject(new Error('We couldn’t reach Google. Check your connection and try again.'));
    };
    document.head.appendChild(script);
  });
  return gsiLoading;
}

/**
 * Raw nonce for Supabase + its SHA-256 (hex) for Google. Google embeds the hash in the ID token;
 * Supabase hashes the raw value and compares, so a captured token can't be replayed elsewhere.
 */
async function makeNonce(): Promise<{ raw: string; hashed: string }> {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const raw = btoa(String.fromCharCode(...bytes)).replace(/[^a-zA-Z0-9]/g, '');
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
  const hashed = Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join(
    '',
  );
  return { raw, hashed };
}

export interface GoogleCredential {
  /** Google ID token (JWT). */
  token: string;
  /** Raw nonce to pass to Supabase `signInWithIdToken`. */
  nonce: string;
}

/**
 * Google's own "Sign in with Google" button (Google Identity Services). The account chooser
 * runs on our origin, so Google shows our domain/app name rather than the Supabase project URL.
 * The ID token is exchanged with Supabase by `onCredential`; a fresh nonce is issued per attempt.
 */
export function GoogleButton({
  text = 'continue_with',
  loginHint,
  onCredential,
  onError,
}: {
  text?: 'continue_with' | 'signup_with' | 'signin_with';
  /** Pre-selects this Google account in the chooser. */
  loginHint?: string;
  onCredential: (credential: GoogleCredential) => Promise<void>;
  onError: (e: unknown) => void;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [failed, setFailed] = useState(false);
  // Latest handlers without re-rendering Google's iframe on every parent render.
  const handlers = useRef({ onCredential, onError });
  useEffect(() => {
    handlers.current = { onCredential, onError };
  });

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [gsi, nonce] = await Promise.all([loadGoogleIdentity(), makeNonce()]);
        const el = slot.current;
        if (cancelled || !el) return;
        gsi.initialize({
          client_id: appConfig.googleClientId,
          nonce: nonce.hashed,
          login_hint: loginHint,
          auto_select: false,
          cancel_on_tap_outside: true,
          context: text === 'signup_with' ? 'signup' : 'signin',
          callback: ({ credential }) => {
            void handlers.current
              .onCredential({ token: credential, nonce: nonce.raw })
              .catch((e: unknown) => {
                handlers.current.onError(e);
                // A nonce is single-use: re-render the button with a new one.
                if (!cancelled) setAttempt((n) => n + 1);
              });
          },
        });
        el.replaceChildren();
        gsi.renderButton(el, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text,
          shape: 'pill',
          logo_alignment: 'center',
          // Google caps the width at 400px.
          width: Math.min(400, Math.max(200, Math.floor(el.clientWidth))),
        });
        setFailed(false);
      } catch (e) {
        if (cancelled) return;
        setFailed(true);
        handlers.current.onError(e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [attempt, loginHint, text]);

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Google renders its button (an iframe) into this slot. */}
      <div ref={slot} className="flex min-h-11 w-full justify-center" />
      {failed ? (
        <button
          type="button"
          className="min-h-11 cursor-pointer text-sm font-bold text-primary hover:underline"
          onClick={() => setAttempt((n) => n + 1)}
        >
          Try Google sign-in again
        </button>
      ) : null}
    </div>
  );
}

/** "or" rule between the Google button and the email form. */
export function OrDivider() {
  return (
    <div className="flex items-center gap-3 text-sm text-muted" role="separator">
      <span className="h-px flex-1 bg-border" />
      or
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
