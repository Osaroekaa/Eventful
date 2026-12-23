import { NextResponse } from 'next/server';
import { events } from '@/data/events';
import { simulateLatency } from '@/lib/delay';

// Return the requested event, or an appropriate error when it cannot be loaded.
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const { searchParams } = new URL(request.url);

  await simulateLatency();

  // Allow the event-details error screen to be previewed with ?fail=1.
  if (searchParams.get('fail') === '1') {
    return NextResponse.json(
      { error: 'Something went wrong while loading this event.' },
      { status: 500 },
    );
  }

  const event = events.find((item) => item.id === id);

  // Tell the browser the event does not exist instead of returning an empty record.
  if (!event) {
    return NextResponse.json({ error: 'Event not found.' }, { status: 404 });
  }

  // Return the matching event as JSON.
  return NextResponse.json(event);
}