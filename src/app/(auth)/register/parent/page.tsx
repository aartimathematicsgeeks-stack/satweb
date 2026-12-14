import { AssessmentHandoffCapture } from '@/features/assessment/handoff-capture';
import { RegisterScreen } from '@/features/auth-ui/register-screen';
import { pageMetadata } from '@/features/public/metadata';

/** Rendered behind a client-side session gate, so navigation can't be validated as instant. */
export const instant = false;

export const metadata = pageMetadata({
  title: 'Create a parent account',
  description: 'Create a free parent account, add your student and start Digital SAT prep today.',
  path: '/register/parent',
});

export default function RegisterPage() {
  return (
    <>
      <AssessmentHandoffCapture />
      <RegisterScreen />
    </>
  );
}
