/** Nigerian mobile numbers: 0803 123 4567, 803 123 4567, +234 803 123 4567 */
const NATIONAL_NUMBER = /^[789][01]\d{8}$/;

/** Returns one stored format, e.g. +2348031234567, or null if the number is invalid. */
export function normalisePhone(input: string): string | null {
  // Remove common formatting characters before checking the number.
  const digits = input.replace(/[\s\-().]/g, '');

  // Accept Nigerian numbers with or without the local leading zero or country code.
  let national: string;
  if (digits.startsWith('+234')) national = digits.slice(4);
  else if (digits.startsWith('234')) national = digits.slice(3);
  else if (digits.startsWith('0')) national = digits.slice(1);
  else national = digits;

  return NATIONAL_NUMBER.test(national) ? `+234${national}` : null;
}