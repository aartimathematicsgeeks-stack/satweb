import { LoginScreen } from '@/features/auth-ui/login-screen';
import { pageMetadata } from '@/features/public/metadata';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata = pageMetadata({
  title: 'Log in',
  description: 'Log in to your parent account.',
  path: '/login',
});

export default function LoginPage() {
  return <LoginScreen />;
}
