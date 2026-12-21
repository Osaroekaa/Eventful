const TIME_ZONE = 'Africa/Lagos';

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatPrice(amount: number): string {
  return amount === 0 ? 'Free' : formatNaira(amount);
}

export function formatFromPrice(lowestPrice: number): string {
  return lowestPrice === 0 ? 'Free' : `From ${formatNaira(lowestPrice)}`;
}

/** Venue plus city, without repeating the city when the venue already ends with it. */
export function formatVenue(venue: string, city: string): string {
  return venue.toLowerCase().endsWith(city.toLowerCase()) ? venue : `${venue}, ${city}`;
}

/** e.g. "Sat, 14 Feb 2027 · 6:00 PM" */
export function formatEventDate(iso: string): string {
  const date = new Date(iso);

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).formatToParts(date);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: TIME_ZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
    .format(date)
    .replace(/\u202f/g, ' ');

  return `${part('weekday')}, ${part('day')} ${part('month')} ${part('year')} · ${time}`;
}