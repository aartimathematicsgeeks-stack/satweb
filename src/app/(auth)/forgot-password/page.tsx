import { ForgotPasswordScreen } from '@/features/auth-ui/forgot-password-screen';
import { pageMetadata } from '@/features/public/metadata';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata = pageMetadata({
  title: 'Reset your password',
  description: 'Request a link to reset your password.',
  path: '/forgot-password',
  noIndex: true,
});

export default function ForgotPasswordPage() {
  return <ForgotPasswordScreen />;
}
