import { Suspense } from 'react';
import { AuthForm } from '@/components/auth/AuthForm';

// Load the shared authentication form in sign-up mode.
export default function SignUpPage() {
  return (
    <Suspense fallback={null}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}