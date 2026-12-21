'use client';

import { useState } from 'react';
import { EventCard } from '@/components/events/EventCard';
import { EventFilters } from '@/components/events/EventFilters';
import { EventSkeleton } from '@/components/events/EventSkeleton';
import { StateMessage } from '@/components/events/StateMessage';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useEvents } from '@/hooks/useEvents';
import type { EventFilters as Filters } from '@/lib/filterEvents';

const DEFAULT_FILTERS: Filters = { q: '', category: '', city: '', sort: 'date' };

export default function EventsPage() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const debouncedQ = useDebouncedValue(filters.q ?? '', 300);
  const { data, isPending, isError, error, refetch } = useEvents({ ...filters, q: debouncedQ });

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-bold text-[#14213D]">Upcoming events</h1>
      <EventFilters filters={filters} onChange={setFilters} onClear={clearFilters} />

      <p aria-live="polite" className="my-4 text-sm text-slate-600">
        {data ? `${data.length} ${data.length === 1 ? 'event' : 'events'}` : '\u00a0'}
      </p>

      {isPending && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => <EventSkeleton key={i} />)}
        </div>
      )}

      {isError && (
        <StateMessage
          title="We could not load events"
          message={error instanceof Error ? error.message : 'Something went wrong.'}
          actionLabel="Try again"
          onAction={() => refetch()}
        />
      )}

      {data && data.length === 0 && (
        <StateMessage
          title="No events match"
          message="Try a different search, or clear your filters."
          actionLabel="Clear filters"
          onAction={clearFilters}
        />
      )}

      {data && data.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((event, index) => (
            <li key={event.id} className="relative">
              <EventCard event={event} preloadImage={index < 3} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}