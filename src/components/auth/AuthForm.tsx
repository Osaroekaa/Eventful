'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useRef, useState, type SyntheticEvent } from 'react';
import { Field } from '@/components/ui/Field';
import { useAuth } from '@/hooks/useAuth';
import { safeNext } from '@/lib/auth';
import { validateLogin, validateSignUp, type AuthErrors } from '@/lib/validation';

const FIELD_ORDER = ['firstName', 'surname', 'email', 'password'] as const;

// Show the matching account form, validate it, and call the browser-based auth helpers.
export function AuthForm({ mode }: { mode: 'signup' | 'login' }) {
  // Decide which form and follow-up destination to use.
  const isSignUp = mode === 'signup';
  const router = useRouter();
  const next = safeNext(useSearchParams().get('next'));
  const { signUp, logIn } = useAuth();

  const [values, setValues] = useState({ firstName: '', surname: '', email: '', password: '' });
  const [errors, setErrors] = useState<AuthErrors>({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const firstNameRef = useRef<HTMLInputElement>(null);
  const surnameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // Update just the field the person is typing in while keeping the other values.
  const update = (key: keyof typeof values) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  // Validate the form, focus the first bad field, then try signing up or logging in.
  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const found = isSignUp ? validateSignUp(values) : validateLogin(values);
    setErrors(found);
    setFormError('');

    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      const targets = { firstName: firstNameRef, surname: surnameRef, email: emailRef, password: passwordRef };
      targets[firstInvalid].current?.focus();
      return;
    }

    setSubmitting(true);
    const result = isSignUp
      ? await signUp(`${values.firstName.trim()} ${values.surname.trim()}`, values.email, values.password)
      : await logIn(values.email, values.password);

    if (!result.ok) {
      setFormError(result.error);
      setSubmitting(false);
      return;
    }
    router.push(next);
  };

  // Preserve the safe return destination when switching between sign-up and login.
  const otherHref = `${isSignUp ? '/login' : '/signup'}?next=${encodeURIComponent(next)}`;

  return (
    <main className="relative isolate flex min-h-[calc(100svh-3.5rem)] items-center justify-center overflow-hidden px-4 py-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-32 top-12 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl" />
      </div>

      <section className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-6 shadow-[0_24px_80px_-28px_rgba(20,33,61,0.28)] backdrop-blur sm:p-9">
        <div className="mb-7 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#14213D] text-lg font-black text-white shadow-lg shadow-blue-950/15">
            E
          </span>
          <div>
            <p className="font-extrabold tracking-tight text-[#14213D]">Eventful</p>
            <p className="text-xs text-slate-500">Make a plan. Be there.</p>
          </div>
        </div>

        <div className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
            {isSignUp ? 'Your next experience starts here' : 'Welcome back'}
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#14213D]">
            {isSignUp ? 'Create your account' : 'Log in to Eventful'}
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            {isSignUp
              ? 'Save your tickets and keep your event plans together.'
              : 'Pick up where you left off and see your tickets.'}
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="firstName"
                label="First name"
                placeholder="e.g. Ada"
                value={values.firstName}
                onChange={update('firstName')}
                error={errors.firstName}
                autoComplete="given-name"
                inputRef={firstNameRef}
              />
              <Field
                id="surname"
                label="Surname"
                placeholder="e.g. Okafor"
                value={values.surname}
                onChange={update('surname')}
                error={errors.surname}
                autoComplete="family-name"
                inputRef={surnameRef}
              />
            </div>
          )}
          <Field id="email" label="Email address" type="email" placeholder="you@example.com" value={values.email} onChange={update('email')} error={errors.email} autoComplete="email" inputRef={emailRef} />
          <Field id="password" label="Password" type="password" placeholder={isSignUp ? 'At least 8 characters' : 'Enter your password'} value={values.password} onChange={update('password')} error={errors.password} autoComplete={isSignUp ? 'new-password' : 'current-password'} inputRef={passwordRef} />

          {formError && (
            <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-1 h-12 rounded-xl bg-orange-700 px-5 font-bold text-white shadow-lg shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-orange-800 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
          >
            {submitting ? 'Please wait…' : isSignUp ? 'Create account' : 'Log in'}
          </button>
        </form>

        <div className="my-6 border-t border-slate-200" />

        <p className="text-center text-sm text-slate-600">
          {isSignUp ? 'Already have an account? ' : 'New to Eventful? '}
          <Link href={otherHref} className="font-bold text-orange-700 underline decoration-orange-300 underline-offset-4 hover:text-orange-800">
            {isSignUp ? 'Log in' : 'Create an account'}
          </Link>
        </p>

        {isSignUp && (
          <p className="mt-5 rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-500">
            Demo account data stays in this browser. Use a demo password, not one you use elsewhere.
          </p>
        )}
      </section>
    </main>
  );
}