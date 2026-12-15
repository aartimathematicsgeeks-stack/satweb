import { unsubscribeHeaders, type EmailContext, type RenderedEmail } from '../layout';
import { assignmentSetEmail, type AssignmentSetData } from './assignment';
import { badgesEmail, type BadgesData } from './badges';
import {
  planReminderEmail,
  planStartedEmail,
  type PlanReminderData,
  type PlanStartedData,
} from './billing';
import {
  childAddedEmail,
  childRemovedEmail,
  type ChildAddedData,
  type ChildRemovedData,
} from './child-profile';
import {
  leadInviteEmail,
  leadMessageEmail,
  leadOfferEmail,
  leadResultsEmail,
  type LeadInviteData,
  type LeadMessageData,
  type LeadOfferData,
  type LeadResultsData,
} from './leads';
import { parentPitchEmail, type ParentPitchData } from './outreach';
import {
  activationEmail,
  leadFollowUpEmail,
  type ActivationData,
  type LeadFollowUpData,
} from './lifecycle';
import {
  giftClaimedEmail,
  giftEndingEmail,
  giftReceiptEmail,
  giftReceivedEmail,
  type GiftClaimedData,
  type GiftEndingData,
  type GiftReceiptData,
  type GiftReceivedData,
} from './gift';
import { checkoutReminderEmail, type CheckoutReminderData } from './checkout-reminder';
import { parentInviteEmail, type ParentInviteData } from './parent-invite';
import { invoiceEmail, paymentLinkEmail, type InvoiceData, type PaymentLinkData } from './payment';
import { testimonialRequestEmail, type TestimonialRequestData } from './testimonial';
import { upgradeNudgeEmail, type UpgradeNudgeData } from './upgrade';
import { welcomeEmail, type WelcomeData } from './welcome';
import { weeklySummaryEmail, type WeeklySummaryData } from './weekly-summary';

/** Payload type of every outbox template key. Payloads are stored as JSON in email_outbox. */
export interface EmailTemplates {
  welcome: WelcomeData;
  'child-added': ChildAddedData;
  'child-removed': ChildRemovedData;
  badges: BadgesData;
  'weekly-summary': WeeklySummaryData;
  'plan-started': PlanStartedData;
  'plan-reminder': PlanReminderData;
  'lead-results': LeadResultsData;
  'lead-invite': LeadInviteData;
  'lead-parent-invite': LeadInviteData;
  'lead-offer': LeadOfferData;
  'lead-message': LeadMessageData;
  'parent-pitch': ParentPitchData;
  'payment-link': PaymentLinkData;
  invoice: InvoiceData;
  'parent-invite': ParentInviteData;
  'testimonial-request': TestimonialRequestData;
  'upgrade-nudge': UpgradeNudgeData;
  'lead-follow-up': LeadFollowUpData;
  activation: ActivationData;
  'gift-received': GiftReceivedData;
  'gift-receipt': GiftReceiptData;
  'gift-claimed': GiftClaimedData;
  'gift-ending': GiftEndingData;
  'checkout-reminder': CheckoutReminderData;
  'assignment-set': AssignmentSetData;
}
export type EmailTemplateKey = keyof EmailTemplates;

/** Optional emails carry an unsubscribe link and List-Unsubscribe headers; each maps to a preference. */
export const UNSUBSCRIBE_KIND = {
  badges: 'achievements',
  'weekly-summary': 'weekly',
  'lead-invite': 'leads',
  'lead-parent-invite': 'leads',
  'lead-offer': 'leads',
  'lead-message': 'leads',
  'upgrade-nudge': 'product',
  'checkout-reminder': 'product',
  'lead-follow-up': 'leads',
  activation: 'product',
} as const satisfies Partial<Record<EmailTemplateKey, string>>;
export type UnsubscribeKind = (typeof UNSUBSCRIBE_KIND)[keyof typeof UNSUBSCRIBE_KIND];

export function unsubscribeKindOf(key: string): UnsubscribeKind | null {
  return (UNSUBSCRIBE_KIND as Record<string, UnsubscribeKind>)[key] ?? null;
}

const RENDERERS: {
  [K in EmailTemplateKey]: (d: EmailTemplates[K], ctx: EmailContext) => RenderedEmail;
} = {
  welcome: welcomeEmail,
  'child-added': childAddedEmail,
  'child-removed': childRemovedEmail,
  badges: badgesEmail,
  'weekly-summary': weeklySummaryEmail,
  'plan-started': planStartedEmail,
  'plan-reminder': planReminderEmail,
  'lead-results': leadResultsEmail,
  'lead-invite': leadInviteEmail,
  // The parent outreach email, with the lead footer and one-click unsubscribe.
  'lead-parent-invite': (d, ctx) => ({
    ...parentPitchEmail({ parentName: null, premiumPerMonth: d.premiumPerMonth ?? null }, ctx),
    headers: unsubscribeHeaders(ctx),
  }),
  'lead-offer': leadOfferEmail,
  'lead-message': leadMessageEmail,
  'parent-pitch': parentPitchEmail,
  'payment-link': paymentLinkEmail,
  invoice: invoiceEmail,
  'parent-invite': parentInviteEmail,
  'testimonial-request': testimonialRequestEmail,
  'upgrade-nudge': upgradeNudgeEmail,
  'lead-follow-up': leadFollowUpEmail,
  activation: activationEmail,
  'gift-received': giftReceivedEmail,
  'gift-receipt': giftReceiptEmail,
  'gift-claimed': giftClaimedEmail,
  'gift-ending': giftEndingEmail,
  'checkout-reminder': checkoutReminderEmail,
  'assignment-set': assignmentSetEmail,
};

/**
 * Gift emails to people who may have no account: the recipient (before claiming) and the buyer
 * (who may have bought as a guest). "gift-ending" goes to the recipient's parent account.
 */
export function giftAudience(key: string): 'gift-recipient' | 'gift-buyer' | null {
  if (key === 'gift-received') return 'gift-recipient';
  if (key === 'gift-receipt' || key === 'gift-claimed') return 'gift-buyer';
  return null;
}

/** Emails to someone a SATGenius admin invited to create a parent account (no account yet). */
export function isInviteTemplate(key: string): boolean {
  return key === 'parent-invite';
}

/** Emails addressed to a lead (no account): lead footer, lead unsubscribe link. */
export function isLeadTemplate(key: string): boolean {
  return key.startsWith('lead-');
}

/** Outreach to parents without an account: footer explains why, and how to stop. */
export function prospectAudience(key: string): 'prospect-parent' | null {
  return key === 'parent-pitch' ? 'prospect-parent' : null;
}

export function isTemplateKey(key: string): key is EmailTemplateKey {
  return Object.hasOwn(RENDERERS, key);
}

export function renderEmail<K extends EmailTemplateKey>(
  key: K,
  data: EmailTemplates[K],
  ctx: EmailContext,
): RenderedEmail {
  return RENDERERS[key](data, ctx);
}

export { badgeMeaning } from './badges';
export { weeklySubject } from './weekly-summary';
export type { LeadPersonal } from './leads';
