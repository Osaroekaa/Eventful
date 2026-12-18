'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchEvents } from '@/lib/api';
import type { EventFilters } from '@/lib/filterEvents';

export function useEvents(filters: EventFilters = {}) {
  return useQuery({
    queryKey: ['events', filters],
    queryFn: () => fetchEvents(filters),
    retry: false,
  });
}