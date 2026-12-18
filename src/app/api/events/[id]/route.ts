import { NextResponse } from 'next/server';
import { events } from '@/data/events';
import { simulateLatency } from '@/lib/delay';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const { searchParams } = new URL(request.url);

  await simulateLatency();

  if (searchParams.get('fail') === '1') {
    return NextResponse.json(
      { error: 'Something went wrong while loading this event.' },
      { status: 500 },
    );
  }

  const event = events.find((item) => item.id === id);

  if (!event) {
    return NextResponse.json({ error: 'Event not found.' }, { status: 404 });
  }

  return NextResponse.json(event);
}