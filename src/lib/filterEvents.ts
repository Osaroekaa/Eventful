import type { Event, SortOption } from '@/types';

export type EventFilters = {
  q?: string;
  category?: string;
  city?: string;
  sort?: SortOption;
};

export function getLowestPrice(event: Event): number {
  return Math.min(...event.tickets.map((ticket) => ticket.price));
}

export function isUpcoming(event: Event, now: Date = new Date()): boolean {
  return new Date(event.startsAt).getTime() > now.getTime();
}

export function isSoldOut(event: Event): boolean {
  return event.tickets.every((ticket) => ticket.remaining === 0);
}

export function filterEvents(
  events: Event[],
  { q, category, city, sort = 'date' }: EventFilters,
  now: Date = new Date(),
): Event[] {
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