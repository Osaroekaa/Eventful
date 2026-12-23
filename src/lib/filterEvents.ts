import type { Event, SortOption } from '@/types';

export type EventFilters = {
  q?: string;
  category?: string;
  city?: string;
  sort?: SortOption;
};

// Find the cheapest ticket tier, which is the price shown on an event card.
export function getLowestPrice(event: Event): number {
  return Math.min(...event.tickets.map((ticket) => ticket.price));
}

// Compare the event's start time with the current time to hide past events.
export function isUpcoming(event: Event, now: Date = new Date()): boolean {
  return new Date(event.startsAt).getTime() > now.getTime();
}

// An event is sold out only when every ticket type has no tickets left.
export function isSoldOut(event: Event): boolean {
  return event.tickets.every((ticket) => ticket.remaining === 0);
}

// Keep upcoming events that match the selected filters, then order them by date or price.
export function filterEvents(
  events: Event[],
  { q, category, city, sort = 'date' }: EventFilters,
  now: Date = new Date(),
): Event[] {
  // Normalise the search term once so title matching is case-insensitive.
  const query = q?.trim().toLowerCase();

  return events
    .filter((event) => isUpcoming(event, now))
    .filter((event) => !query || event.title.toLowerCase().includes(query))
    .filter((event) => !category || event.category === category)
    .filter((event) => !city || event.city === city)
    .sort((a, b) =>
      sort === 'price'
        ? getLowestPrice(a) - getLowestPrice(b)
        : new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime(),
    );
}