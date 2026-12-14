import { OnboardingScreen } from '@/features/auth-ui/onboarding-screen';
import { pageMetadata } from '@/features/public/metadata';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata = pageMetadata({
  title: 'Finish setting up',
  description: 'Finish setting up your parent account.',
  path: '/onboarding',
  noIndex: true,
});

export default function OnboardingPage() {
  return <OnboardingScreen />;
}
