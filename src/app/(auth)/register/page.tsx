import { redirect } from 'next/navigation';

/** Only parents sign themselves up (staff accounts are invited by an admin). */
export default function RegisterPage() {
  redirect('/register/parent');
}
