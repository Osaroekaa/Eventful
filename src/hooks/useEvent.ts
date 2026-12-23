'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchEvent } from '@/lib/api';

// Load one event by its ID and skip the request until an ID is available.
export function useEvent(id: string | undefined) {
  return useQuery({
    queryKey: ['event', id],
    queryFn: () => fetchEvent(id ?? ''),
    enabled: Boolean(id),
    retry: false,
  });
}