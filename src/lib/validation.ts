import { normalisePhone } from '@/lib/phone';

export type BuyerInput = { firstName: string; surname: string; email: string; phone: string };
export type BuyerErrors = Partial<Record<keyof BuyerInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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