import type { Event } from '@/types';
import type { EventFilters } from '@/lib/filterEvents';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Visiting any page with ?fail=1 makes API calls fail, to show the error state. */
function shouldFail(): boolean {
  return (
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('fail') === '1'
  );
}

// Send an API request, convert non-success responses into a useful error, and decode successful JSON.
async function request<T>(path: string, params: URLSearchParams): Promise<T> {
  if (shouldFail()) params.set('fail', '1');

  const query = params.toString();
  const response = await fetch(query ? `${path}?${query}` : path);

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(body?.error ?? 'Something went wrong.', response.status);
  }

  return response.json() as Promise<T>;
}

// Turn the search form's filters into query parameters for the event-list endpoint.
export function fetchEvents(filters: EventFilters = {}): Promise<Event[]> {
  const params = new URLSearchParams();
  if (filters.q) params.set('q', filters.q);
  if (filters.category) params.set('category', filters.category);
  if (filters.city) params.set('city', filters.city);
  if (filters.sort) params.set('sort', filters.sort);

  return request<Event[]>('/api/events', params);
}

// Request one event by ID, escaping the ID so it is safe to place in the URL.
export function fetchEvent(id: string): Promise<Event> {
  return request<Event>(`/api/events/${encodeURIComponent(id)}`, new URLSearchParams());
}