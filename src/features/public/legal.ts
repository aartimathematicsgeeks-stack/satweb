/**
 * Published legal documents (Privacy Policy and Terms of Service).
 * Every statement here must describe what the product actually does. Update the text
 * (and bump CURRENT_CONSENT_VERSION so parents re-accept) whenever practices change.
 */
import { CURRENT_CONSENT_VERSION } from '@/shared/constants';
import { brand } from '@/lib/config';
import type { ArticleBlock } from './article-blocks';

export interface LegalSection {
  id: string;
  heading: string;
  blocks: ArticleBlock[];
}
export interface LegalDocument {
  title: string;
  version: string;
  summary: string;
  sections: LegalSection[];
}

const P = brand.productName;
const C = brand.companyName;
const E = brand.supportEmail;

/** Human-readable effective date of the current version (CURRENT_CONSENT_VERSION is YYYY-MM-DD). */
export function effectiveDate(version: string = CURRENT_CONSENT_VERSION): string {
  const d = new Date(`${version}T00:00:00Z`);
  return Number.isNaN(d.getTime())
    ? version
    : d.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      });
}

export const SITE = 'sat.mathematicsgeek.com';

export const PRIVACY_POLICY: LegalDocument = {
  title: 'Privacy Policy',
  version: CURRENT_CONSENT_VERSION,
  summary: `${P} is used by teenagers and sometimes younger students, so we collect as little as possible, never sell personal information, never show advertising to students, and give parents control over everything, including the AI tutor, data export and deletion.`,
  sections: [
    {
      id: 'who-we-are',
      heading: '1. Who we are',
      blocks: [
        {
          type: 'p',
          text: `${P} (${SITE}) is an online Digital SAT preparation service operated by ${C} (“we,” “us,” “our”). This policy explains what personal information we collect, how we use it, who we share it with and the choices you have. You can contact us about privacy at any time at ${E}.`,
        },
      ],
    },
    {
      id: 'parents-and-children',
      heading: '2. Parents hold the accounts',
      blocks: [
        {
          type: 'p',
          text: 'Accounts can only be created by adults: a parent or legal guardian aged 18 or over, and members of our own team (staff accounts for administrators, teachers, editors and reviewers). Students never create accounts and never give us an email address or password. A parent adds a student profile in the parent account and opens the student’s study profile from there. Leaving the student’s study profile to reach parent settings or billing requires the parent’s password.',
        },
        {
          type: 'p',
          text: 'Most students are 13 to 18 years old, but some may be younger. We do not knowingly collect personal information directly from children under 13. Before any student profile is created, the parent must confirm that they are the student’s parent or legal guardian and give consent to our handling of the student’s information, as required by the Children’s Online Privacy Protection Act (COPPA). We record each consent with its date, the version of this policy and basic technical details as evidence. Where the law requires us to verify that a person is a student’s parent, we may ask for additional verification before a student profile can be used. A parent can withdraw consent at any time by deleting the student profile or the account.',
        },
      ],
    },
    {
      id: 'what-we-collect',
      heading: '3. What we collect, and what we deliberately don’t',
      blocks: [
        { type: 'p', text: 'About the parent:' },
        {
          type: 'list',
          items: [
            'Name, email address and password (passwords are handled by our authentication provider and are never visible to us). If you choose Sign in with Google, we receive your name and email address from Google.',
            'Your mobile number, if you choose to give it. It is optional and used only to contact you about your account.',
            'Country, preferred language and consent choices with timestamps.',
            'Billing records if you buy a plan (plan, amounts, status). Card details are handled entirely by our payment processor, Stripe; we never receive or store full card numbers.',
          ],
        },
        { type: 'p', text: 'About each student (only what the service needs):' },
        {
          type: 'list',
          items: [
            'A first name or nickname of your choosing, an avatar, grade or program, country, an optional target SAT score (400–1600), an optional test date, optional interests and a daily goal.',
            'Study activity created while using the service: lessons completed, answers given, practice and mock test results, estimated score ranges, time spent, streaks and badges.',
          ],
        },
        {
          type: 'p',
          text: `If you take the Quick Assessment without an account: the email address and mobile number you enter, the section you choose, your answers and score, whether you want tips and offers by email, and the date, IP address and browser of the request. We use the mobile number only to contact you about the results and how ${P} can help. We do not ask for a name or any other details.`,
        },
        {
          type: 'p',
          text: 'If you buy a gift plan: your name and email address, the recipient’s name and email address, your optional message, the card design and the delivery date you choose.',
        },
        {
          type: 'p',
          text: 'If you send us a testimonial: the text you write and the name you choose to show with it. We publish a testimonial only with your consent.',
        },
        {
          type: 'p',
          text: 'We do not ask for, and ask you not to provide, a student’s full name, date of birth, photograph, home address, phone number or email address. Students cannot upload photos, message other users or publish anything publicly.',
        },
      ],
    },
    {
      id: 'how-we-use',
      heading: '4. How we use information',
      blocks: [
        {
          type: 'list',
          items: [
            'To provide the service: skill lessons, topic practice, full-length timed mock tests, estimated score ranges, printable worksheets, streaks, badges and recommendations.',
            'To give parents an honest picture of progress through progress reports and weekly progress summary emails. Recommendations and score estimates come from the student’s actual answers; where there is too little data, we say so.',
            'To secure the service, prevent abuse and fix problems.',
            'To process payments and meet legal and tax obligations.',
            'To send transactional messages (for example sign-in, security, billing and gift delivery emails). Tips and offers emails are optional, and every one includes an unsubscribe link.',
            'Quick Assessment: we email you the results. Anything further (tips and offers) is sent only if you leave the tips-and-offers box checked on the form (you can uncheck it), and you can unsubscribe at any time.',
          ],
        },
        {
          type: 'p',
          text: 'We do not show advertising to students, do not use students’ information for targeted advertising or marketing profiles, and do not track students across other websites or apps. We do not sell personal information, and we do not share it for cross-context behavioral advertising.',
        },
      ],
    },
    {
      id: 'ai',
      heading: '5. The AI tutor and parental controls',
      blocks: [
        {
          type: 'p',
          text: 'The optional AI tutor (which explains a step or gives a hint) uses a third-party AI model provider. It is off by default and is available to a student only when the parent turns it on.',
        },
        {
          type: 'list',
          items: [
            'We send the minimum context needed to answer: the student’s message, the question or topic being studied, and a short summary of their practice in the app so the explanation fits them (their level, target score, weeks until the test, accuracy by section and skill, and the most common reasons for missed questions). We never send names, email addresses, account IDs or contact details.',
            'Tutor conversations are not stored on our servers beyond what is needed to deliver the reply and enforce daily limits; the short recent history is kept on the device.',
            'We only use AI providers that do not train their models on the information we send. A provider may keep it for a short time to prevent abuse and fix problems, then deletes it.',
            'AI answers can be wrong. The tutor is designed to guide rather than hand over answers, and it does not replace a teacher or parent.',
            'A parent can turn the AI tutor off at any time in settings, and it stops immediately.',
          ],
        },
      ],
    },
    {
      id: 'legal-bases',
      heading: '6. Laws we follow',
      blocks: [
        {
          type: 'p',
          text: `${P} is designed for families in the United States. We handle personal information based on parental consent, our agreement with the parent, our legal obligations and the need to keep the service secure. In particular:`,
        },
        {
          type: 'list',
          items: [
            'Children’s Online Privacy Protection Act (COPPA): we obtain verifiable parental consent before handling a student’s information, we do not knowingly collect personal information directly from children under 13, and parents can review, change and delete their children’s information at any time.',
            'State privacy laws, including the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA/CPRA): see “Your rights and controls” below.',
            'Family Educational Rights and Privacy Act (FERPA): we do not work with schools and do not receive education records from schools, so FERPA does not apply to our service.',
          ],
        },
      ],
    },
    {
      id: 'sharing',
      heading: '7. Who we share information with',
      blocks: [
        {
          type: 'p',
          text: 'We share personal information only with service providers that act on our instructions under written contracts, and only as needed:',
        },
        {
          type: 'list',
          items: [
            'Vercel: website hosting.',
            'Supabase: database and authentication (sign-in and password reset emails).',
            'Stripe: payments, subscriptions and receipts.',
            'Resend: email delivery for transactional emails, progress summaries and opted-in tips and offers.',
            'Upstash: temporary caching to keep the service fast and to enforce limits.',
            'An AI model provider: only when a parent has turned on the AI tutor, as described above.',
            'Google: if you choose Sign in with Google; and Google Tag Manager and Google Analytics, only if you accept analytics cookies in the cookie banner (you can change this any time via “Cookie preferences” in the footer). Analytics never loads in the student’s study area.',
          ],
        },
        {
          type: 'p',
          text: 'Teacher assignments: when our teachers set a timed practice or mock test for a class, its leaderboard is shown to the other students in that class and their parents. It shows each student’s display name, avatar, rank, score and time taken, or that they were absent. It never shows a surname, email address or anything else from your account. A display name can be changed at any time in the student’s profile settings.',
        },
        {
          type: 'p',
          text: 'We may disclose information if required by law or to protect the safety of a student or others. If our business is sold or merged, personal information may be transferred under the same protections described in this policy. The College Board does not receive any information from us; we are independent of it.',
        },
      ],
    },
    {
      id: 'transfers',
      heading: '8. Where information is stored',
      blocks: [
        {
          type: 'p',
          text: 'Our service providers may store and process information in the United States and other countries. We choose providers with strong security commitments and require them to protect personal information as described in this policy.',
        },
      ],
    },
    {
      id: 'retention',
      heading: '9. How long we keep information',
      blocks: [
        {
          type: 'list',
          items: [
            'Account and study data: for as long as the account is active.',
            'Deleted student profile: removed from your account immediately and permanently erased within 30 days. Until it is erased, our teachers can still view it (read-only).',
            'Deleted account: removed from the service immediately and permanently erased, including all student profiles, after a 30-day grace period (during which you can ask us to cancel the deletion). Backups containing the data are overwritten in the normal backup cycle.',
            'Billing records: kept for the period required by tax and accounting law, with no study data attached.',
            'Quick Assessment (no account): kept until you ask us to delete it. Write to us and we will erase the email address, the mobile number, the answers and the email history.',
            'Gift plans: kept while the gift can be claimed and then as long as needed for billing records.',
            'Security and audit records: kept only as long as needed to protect the service and meet legal obligations.',
          ],
        },
      ],
    },
    {
      id: 'your-rights',
      heading: '10. Your rights and controls',
      blocks: [
        {
          type: 'p',
          text: 'Parents can use these rights for themselves and for their children, most of them directly in the parent settings:',
        },
        {
          type: 'list',
          items: [
            'Know and access: download a machine-readable copy of your account and your students’ data from the parent settings.',
            'Correct: edit your details and each student’s profile at any time.',
            'Delete: delete a student profile, or delete your whole account, from the parent settings.',
            'Withdraw consent: turn off the AI tutor or tips and offers emails; withdrawing consent to the handling of a student’s information means deleting the student profile.',
            'Opt out of sale or sharing: we do not sell personal information or share it for cross-context behavioral advertising, so there is nothing to opt out of, but you may still contact us.',
            'No discrimination: we will not treat you differently for using any of these rights.',
          ],
        },
        {
          type: 'p',
          text: `California residents, and residents of other states with similar privacy laws, have the right to know what personal information we collect, use and disclose, and to request deletion and correction. You can make a request in the app or by emailing ${E}. You may also use an authorized agent. We may need to confirm your identity before acting on a request, and we will respond within the time the law requires (usually 45 days). If we decline a request, you may appeal by replying to our response.`,
        },
      ],
    },
    {
      id: 'security',
      heading: '11. Security',
      blocks: [
        {
          type: 'p',
          text: 'We use encryption in transit and at rest, short-lived access tokens, role-based staff access with audit logs (our teachers can view student profiles and progress, read-only, to support learning; every profile they open is logged), and separate student sessions so that a student profile can never reach parent settings or billing. No system is perfectly secure; if a breach affecting your information occurs, we will notify you and the relevant authorities as required by law.',
        },
      ],
    },
    {
      id: 'changes',
      heading: '12. Changes to this policy',
      blocks: [
        {
          type: 'p',
          text: 'When we make a material change, we will update the version date below and ask parents to review and accept the new version before continuing to use the service.',
        },
      ],
    },
    {
      id: 'contact',
      heading: '13. Contact us',
      blocks: [
        {
          type: 'p',
          text: `${C} (${P}). Email: ${E}. Please include your account email and the student profile concerned, if any. We aim to acknowledge requests within 72 hours and resolve them within 30 days, or sooner where the law requires.`,
        },
      ],
    },
  ],
};

export const TERMS_OF_SERVICE: LegalDocument = {
  title: 'Terms of Service',
  version: CURRENT_CONSENT_VERSION,
  summary: `These terms explain the agreement between you (the parent or guardian) and ${C} when you use ${P}. Please read them together with our Privacy Policy.`,
  sections: [
    {
      id: 'agreement',
      heading: '1. The agreement',
      blocks: [
        {
          type: 'p',
          text: `${P} (${SITE}) is operated by ${C} (“we,” “us,” “our”). By creating an account or using the service, you agree to these terms on your own behalf and on behalf of any student for whom you create a study profile. If you do not agree, please do not use the service.`,
        },
      ],
    },
    {
      id: 'eligibility',
      heading: '2. Who can use the service',
      blocks: [
        {
          type: 'list',
          items: [
            'You must be at least 18 and the parent or legal guardian of each student you add.',
            'Students use the service only through a study profile opened from their parent’s account, with supervision appropriate to their age.',
            'You must keep your password confidential, and you are responsible for activity on your account, including activity in your students’ study profiles.',
          ],
        },
      ],
    },
    {
      id: 'independence',
      heading: '3. Independence from the College Board',
      blocks: [
        {
          type: 'p',
          text: `${P} is an independent test preparation service. SAT® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, this product. The SAT name is used only to describe the test our original content prepares students for. Official test information, registration, dates and scores come only from the College Board.`,
        },
        {
          type: 'p',
          text: 'We do not guarantee any particular score, score increase, or college admission outcome. Estimated score ranges are estimates based on the student’s practice, not predictions of an official score.',
        },
      ],
    },
    {
      id: 'service',
      heading: '4. The service',
      blocks: [
        {
          type: 'list',
          items: [
            'Lessons, practice questions, worksheets and mock tests are original or licensed material prepared by our team and reviewed before publication. Despite our care, content may occasionally contain errors; please report them and we will correct them.',
            'Features may change as we improve the service. We will not remove a paid feature you rely on during a paid period without notice and, where appropriate, a prorated remedy.',
            'The optional AI tutor is a study aid, may give inaccurate answers, and is available only when you turn it on.',
          ],
        },
      ],
    },
    {
      id: 'plans',
      heading: '5. Free and paid plans',
      blocks: [
        {
          type: 'list',
          items: [
            'The free plan includes limited practice and mock tests and may change with notice.',
            'Prices are shown in US dollars (USD), together with any applicable taxes, before you pay.',
            'Monthly and yearly subscriptions renew automatically at the end of each billing period, and your payment method is charged at the then-current price, until you cancel. You can cancel at any time from the billing page; access continues until the end of the current paid period.',
            'Plans paid once through an invoice or payment link, and gift plans, cover a fixed period and do not renew automatically.',
            'Except where required by law, payments are non-refundable, including for partial periods. If you think you were charged in error, contact us and we will review it.',
            'If a payment fails, we may limit paid features until it is resolved.',
            'Gift plans: the buyer pays for a fixed period. Anyone with the gift code can claim it, so please share it only with the intended recipient.',
            'Any consumer rights you have under the laws of your state are not affected.',
          ],
        },
      ],
    },
    {
      id: 'acceptable-use',
      heading: '6. Acceptable use',
      blocks: [
        { type: 'p', text: 'You agree not to, and to make sure your students do not:' },
        {
          type: 'list',
          items: [
            'copy, scrape, resell or publicly share our questions, lessons, worksheets or mock tests (printing worksheets for your own family’s study is fine);',
            'use the service to cheat on, or gain an unfair advantage in, a real test;',
            'try to access other users’ accounts or data, or interfere with the security or operation of the service;',
            'use automated tools to access the service or misuse the AI tutor;',
            'enter personal information about a student beyond what the forms ask for.',
          ],
        },
      ],
    },
    {
      id: 'ip',
      heading: '7. Intellectual property',
      blocks: [
        {
          type: 'p',
          text: `Our original content, software and branding are owned by ${C} or its licensors. We grant you a personal, non-transferable, revocable license to use the service for your family’s non-commercial study while your account is active.`,
        },
        {
          type: 'p',
          text: 'If you send us a testimonial or feedback, you allow us to use it to improve and promote the service. We publish testimonials only with your consent.',
        },
        {
          type: 'p',
          text: 'Some color pictures in the service are Twemoji graphics, copyright Twitter, Inc. and other contributors, used under the Creative Commons Attribution 4.0 license (creativecommons.org/licenses/by/4.0).',
        },
      ],
    },
    {
      id: 'privacy',
      heading: '8. Privacy and children’s information',
      blocks: [
        {
          type: 'p',
          text: 'Our Privacy Policy explains how we handle personal information, including parental consent, collecting only what we need about students, the AI tutor and your rights to export and delete data. It forms part of these terms.',
        },
      ],
    },
    {
      id: 'termination',
      heading: '9. Suspension and termination',
      blocks: [
        {
          type: 'p',
          text: 'You can delete your account at any time from the parent settings. We may suspend or close accounts that seriously or repeatedly break these terms, with notice where reasonable. When an account is closed, personal information is deleted as described in the Privacy Policy.',
        },
      ],
    },
    {
      id: 'liability',
      heading: '10. Disclaimers and limitation of liability',
      blocks: [
        {
          type: 'p',
          text: 'The service is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose and non-infringement. We do not promise that the service will be uninterrupted or error-free, or that it will produce any particular test result.',
        },
        {
          type: 'p',
          text: 'To the fullest extent permitted by law, we are not liable for any indirect, incidental, special, consequential or punitive damages, or for lost profits or lost data, and our total liability for any claim relating to the service is limited to the greater of the amount you paid us in the 12 months before the claim or US$100.',
        },
        {
          type: 'p',
          text: 'Some states do not allow certain warranty disclaimers or limitations of liability, so some of the above may not apply to you. Nothing in these terms limits liability that cannot be limited by law.',
        },
      ],
    },
    {
      id: 'law',
      heading: '11. Governing law and disputes',
      blocks: [
        {
          type: 'p',
          text: `If you have a concern, please contact us first at ${E}; we will try to resolve it informally within 30 days.`,
        },
        // TODO(owner): confirm governing law and venue
        {
          type: 'p',
          text: 'These terms are governed by the laws of the State of Delaware, without regard to its conflict-of-law rules. Any dispute that is not resolved informally will be heard in the state or federal courts located in Delaware, and you and we agree to their jurisdiction. Either of us may instead bring an eligible claim in small-claims court.',
        },
        {
          type: 'p',
          text: 'If you live in another state, you keep the protection of any consumer laws of your state that cannot be waived, and nothing in these terms takes those rights away.',
        },
      ],
    },
    {
      id: 'changes',
      heading: '12. Changes to these terms',
      blocks: [
        {
          type: 'p',
          text: 'If we make material changes, we will notify you and ask you to accept the new version before continuing to use the service. If you do not agree, you may cancel and delete your account.',
        },
      ],
    },
    {
      id: 'general',
      heading: '13. General',
      blocks: [
        {
          type: 'p',
          text: 'If any part of these terms is found unenforceable, the rest stays in effect. If we do not enforce a term right away, we have not given up the right to do so later. These terms, together with the Privacy Policy, are the whole agreement between you and us about the service.',
        },
      ],
    },
    {
      id: 'contact',
      heading: '14. Contact',
      blocks: [
        {
          type: 'p',
          text: `${C === P ? '' : `${P} is a product of ${C}. `}Questions about these terms, billing or the service: ${E}.`,
        },
      ],
    },
  ],
};
