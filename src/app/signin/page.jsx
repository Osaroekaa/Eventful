import { Suspense } from 'react';
import { AuthForm } from '@/components/auth/AuthForm';

// Render the shared authentication form inside Suspense because it reads the URL query.
export default function SignUpPage() {
  return (
    <Suspense fallback={null}>
      <AuthForm mode="signup" />
    </Suspense>
  );
}