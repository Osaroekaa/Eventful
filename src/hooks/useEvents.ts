'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from '@/lib/api';
import type { EventFilters } from '@/lib/filterEvents';

// Fetch the event list for the current filters and let React Query cache the result.
export function useEvents(filters: EventFilters = {}) {
  return useQuery({
    queryKey: ['events', filters],
    queryFn: () => fetchEvents(filters),
    retry: false,
  });
}