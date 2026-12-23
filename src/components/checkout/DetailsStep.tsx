'use client';

import { useRef, useState, type SyntheticEvent } from 'react';
import { Field } from '@/components/ui/Field';
import { normalisePhone } from '@/lib/phone';
import { validateBuyer, type BuyerErrors, type BuyerInput } from '@/lib/validation';
import type { BuyerDetails } from '@/types';

const FIELD_ORDER = ['firstName', 'surname', 'email', 'phone'] as const;

// The parent supplies previously entered buyer details and receives the validated details.
type Props = {
  initial: BuyerDetails | null;
  onSubmit: (buyer: BuyerDetails) => void;
};

// Collect and validate the buyer's name, email, and Nigerian phone number.
export function DetailsStep({ initial, onSubmit }: Props) {
  // Fill the form from saved details when available; split the full name for editing.
  const [values, setValues] = useState<BuyerInput>(() => {
    const [firstName = '', ...surnameParts] = (initial?.name ?? '').trim().split(/\s+/);
    return {
      firstName,
      surname: surnameParts.join(' '),
      email: initial?.email ?? '',
      phone: initial?.phone.replace(/^\+234/, '') ?? '',
    };
  });
  const [errors, setErrors] = useState<BuyerErrors>({});
  const firstNameRef = useRef<HTMLInputElement>(null);
  const surnameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // Change one field while preserving the other form values.
  const update = (key: keyof BuyerInput) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  // Stop the normal browser submit, show validation errors, then send clean buyer data upward.
  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateBuyer(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((key) => found[key]);
    if (firstInvalid) {
      const targets = { firstName: firstNameRef, surname: surnameRef, email: emailRef, phone: phoneRef };
      targets[firstInvalid].current?.focus();
      return;
    }

    const phone = normalisePhone(values.phone);
    if (!phone) return;

    onSubmit({
      name: `${values.firstName.trim()} ${values.surname.trim()}`,
      email: values.email.trim(),
      phone,
    });
  };

  // Render the editable contact fields and their validation feedback.
  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field id="firstName" label="First name" type="text" inputMode="text" placeholder="John" value={values.firstName} onChange={update('firstName')} error={errors.firstName} autoComplete="given-name" inputRef={firstNameRef} />
      <Field id="surname" label="Surname" type="text" inputMode="text" placeholder="Doe" value={values.surname} onChange={update('surname')} error={errors.surname} autoComplete="family-name" inputRef={surnameRef} />
      <Field id="email" label="Email" type="email" inputMode="email" placeholder="john.doe@example.com" value={values.email} onChange={update('email')} error={errors.email} autoComplete="email" inputRef={emailRef} />
      <Field id="phone" label="Phone number" type="tel" inputMode="tel" placeholder="803 123 4567" value={values.phone} onChange={update('phone')} error={errors.phone} autoComplete="tel" prefix="+234" inputRef={phoneRef} />
      <button type="submit" className="h-12 rounded-lg bg-orange-700 font-bold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
        Continue
      </button>
    </form>
  );
}