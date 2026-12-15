'use client';

import { CURRENT_CONSENT_VERSION } from '@/shared/constants';
import { api } from '@/lib/api';
import { appConfig } from '@/lib/config';
import { supabase } from '@/lib/supabase';
import { refreshMe } from '@/features/auth/auth';
import { useSession } from '@/store/session';
import { forgetInviteToken } from './invite-token';
import { toE164 } from '@/shared/phone';
import type { PhoneInput } from '@/shared/validation';

export interface OnboardingValues {
  name: string;
  countryCode: string;
  productEmails: boolean;
  /** Optional mobile number as entered (country code + number). */
  phone?: PhoneInput;
}

/** The mobile number in E.164, or undefined when none was entered. */
function phoneOf(values: OnboardingValues): string | undefined {
  return (values.phone && toE164(values.phone.country, values.phone.number)) || undefined;
}

/**
 * Records the parent profile + consents for the signed-in Supabase user, then reloads /me.
 * `payPath` is set when an admin invitation arranged a payment link: go there next.
 */
export async function completeOnboarding(values: OnboardingValues, inviteToken?: string) {
  const res = await api.account.onboardParent({
    name: values.name.trim(),
    countryCode: values.countryCode.toUpperCase(),
    ...(phoneOf(values) ? { phone: phoneOf(values) } : {}),
    consentVersion: CURRENT_CONSENT_VERSION,
    acceptTerms: true,
    acceptPrivacy: true,
    acceptChildDataProcessing: true,
    productEmails: values.productEmails,
    ...(inviteToken ? { inviteToken } : {}),
  });
  if (res.invite) forgetInviteToken();
  const me = await refreshMe();
  return { me, payPath: res.invite?.payPath ?? null };
}

/** Where a newly onboarded parent goes: an invitation's payment page, else their dashboard. */
export function afterOnboardingPath(payPath: string | null): string {
  return payPath && /^\/pay\/[A-Za-z0-9_-]+$/.test(payPath) ? payPath : '/parent?welcome=1';
}

export type RegisterOutcome =
  { outcome: 'onboarded'; payPath: string | null } | { outcome: 'confirm-email' };

/**
 * Supabase sign-up, then onboarding when a session is returned immediately. When email
 * confirmation is required, onboarding finishes on first login (/onboarding).
 * Retrying after a failed onboarding step reuses the existing session instead of signing up again.
 */
export async function registerParent(
  values: OnboardingValues & { email: string; password: string },
  inviteToken?: string,
): Promise<RegisterOutcome> {
  if (!useSession.getState().session) {
    const { data, error } = await supabase.auth.signUp({
      email: values.email.trim().toLowerCase(),
      password: values.password,
      options: {
        // The link signs the parent in (session in the URL fragment) and the auth layout sends
        // them on to /onboarding; if no session arrives, /login shows "Email confirmed".
        emailRedirectTo: `${appConfig.siteUrl}/login?confirmed=1`,
        // Used to prefill onboarding if email confirmation is required.
        data: {
          name: values.name.trim(),
          country_code: values.countryCode,
          ...(phoneOf(values) ? { phone: phoneOf(values) } : {}),
          product_emails: values.productEmails,
          // An invitation's token, for onboarding after the confirmation link (any tab).
          ...(inviteToken ? { invite_token: inviteToken } : {}),
        },
      },
    });
    if (error) throw error;
    // With confirmations on, Supabase hides existing accounts by returning a user with no identities.
    if (data.user && data.user.identities && data.user.identities.length === 0)
      throw new Error('User already registered');
    if (!data.session) return { outcome: 'confirm-email' };
    useSession.getState().setSession(data.session);
  }
  const { payPath } = await completeOnboarding(values, inviteToken);
  return { outcome: 'onboarded', payPath };
}
