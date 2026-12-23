import { normalisePhone } from '@/lib/phone';

export type BuyerInput = { firstName: string; surname: string; email: string; phone: string };
export type BuyerErrors = Partial<Record<keyof BuyerInput, string>>;

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Check buyer details and return a message for each field that needs fixing.
export function validateBuyer({ firstName, surname, email, phone }: BuyerInput): BuyerErrors {
  const errors: BuyerErrors = {};

  if (!firstName.trim()) errors.firstName = 'Enter your first name.';
  if (!surname.trim()) errors.surname = 'Enter your surname.';

  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter a valid email, like name@example.com.';

  if (!phone.trim()) errors.phone = 'Enter your phone number.';
  else if (!normalisePhone(phone)) {
    errors.phone = 'Enter a valid Nigerian number, like 0803 123 4567 or +234 803 123 4567.';
  }

  return errors;
}

export type AuthInput = { firstName: string; surname: string; email: string; password: string };
export type AuthErrors = Partial<Record<keyof AuthInput, string>>;

const MIN_PASSWORD_LENGTH = 8;

// Check the fields required to log in and report missing or malformed values.
export function validateLogin({ email, password }: Pick<AuthInput, 'email' | 'password'>): AuthErrors {
  const errors: AuthErrors = {};
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL.test(email.trim())) errors.email = 'Enter a valid email, like name@example.com.';
  if (!password) errors.password = 'Enter your password.';
  return errors;
}

// Apply login checks, then also require a name and a sufficiently long password for sign-up.
export function validateSignUp(input: AuthInput): AuthErrors {
  const errors = validateLogin(input);
  if (!input.firstName.trim()) errors.firstName = 'Enter your first name.';
  if (!input.surname.trim()) errors.surname = 'Enter your surname.';
  if (input.password && input.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  return errors;
}