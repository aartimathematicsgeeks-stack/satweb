import { ResetPasswordScreen } from '@/features/auth-ui/reset-password-screen';
import { pageMetadata } from '@/features/public/metadata';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata = pageMetadata({
  title: 'Choose a new password',
  description: 'Choose a new password for your account.',
  path: '/reset-password',
  noIndex: true,
});

export default function ResetPasswordPage() {
  return <ResetPasswordScreen />;
}
