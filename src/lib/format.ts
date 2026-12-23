const TIME_ZONE = 'Africa/Lagos';

// Show prices as whole Nigerian naira with the correct currency symbol.
export function formatNaira(amount: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

// Display a zero-priced ticket as "Free" instead of a currency amount.
export function formatPrice(amount: number): string {
  return amount === 0 ? 'Free' : formatNaira(amount);
}

// Label the cheapest ticket as either free or "From" its price.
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

  // Format the calendar date and clock time separately to control their display order.
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).formatToParts(date);

  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  // Always show event times in Lagos time, regardless of the viewer's device timezone.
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