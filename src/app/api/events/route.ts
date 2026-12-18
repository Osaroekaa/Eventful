import { NextResponse } from 'next/server';
import { events } from '@/data/events';
import { simulateLatency } from '@/lib/delay';
import { filterEvents } from '@/lib/filterEvents';
import type { SortOption } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  await simulateLatency();

  if (searchParams.get('fail') === '1') {
    return NextResponse.json(
      { error: 'Something went wrong while loading events.' },
      { status: 500 },
    );
  }

  const sort: SortOption = searchParams.get('sort') === 'price' ? 'price' : 'date';

  const result = filterEvents(events, {
    q: searchParams.get('q') ?? undefined,
    category: searchParams.get('category') ?? undefined,
    city: searchParams.get('city') ?? undefined,
    sort,
  });

  return NextResponse.json(result);
}