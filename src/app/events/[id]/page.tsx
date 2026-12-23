'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { use, useState } from 'react';
import { EventHeader } from '@/components/event-details/EventHeader';
import { TicketSelector } from '@/components/event-details/TicketSelector';
import { StateMessage } from '@/components/events/StateMessage';
import { useEvent } from '@/hooks/useEvent';
import { useOrders } from '@/hooks/useOrders';
import { ApiError } from '@/lib/api';
import { saveDraft } from '@/lib/draft';
import { formatNaira } from '@/lib/format';
import { calculateSubtotal } from '@/lib/pricing';

// Show event details, update selected ticket quantities, and begin checkout.
export default function EventDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: event, isPending, isError, error, refetch } = useEvent(id);
  const { orders } = useOrders();
  // Track one selected quantity for each ticket type shown for this event.
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Keep the page layout visible while the event request is in progress.
  if (isPending) {
    return <main className="mx-auto max-w-2xl px-4 py-6" aria-busy="true"><div className="h-72 animate-pulse rounded-xl bg-slate-200" /></main>;
  }

  // Distinguish a missing event from a temporary API failure so the visitor gets a useful action.
  if (isError) {
    const notFound = error instanceof ApiError && error.status === 404;
    return (
      <main className="mx-auto max-w-2xl px-4 py-6">
        {notFound ? (
          <div className="py-16 text-center">
            <h1 className="text-xl font-bold">Event not found</h1>
            <p className="mt-2 text-slate-600">This event may have been removed, or the link is wrong.</p>
            <Link href="/" className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">Back to events</Link>
          </div>
        ) : (
          <StateMessage title="We could not load this event" message={error.message} actionLabel="Try again" onAction={() => refetch()} />
        )}
      </main>
    );
  }

  // Calculate the current selection so the sticky checkout bar shows the right amount.
  const lines = event.tickets
    .map((ticket) => ({ ticketId: ticket.id, unitPrice: ticket.price, quantity: quantities[ticket.id] ?? 0 }))
    .filter((line) => line.quantity > 0);
  const subtotal = calculateSubtotal(lines);
  const hasTickets = lines.length > 0;

  // Save the selected event and quantities before opening the checkout page.
  const handleContinue = () => {
    saveDraft({ eventId: event.id, quantities });
    router.push('/checkout');
  };

  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-6 pb-28">
      {/* Return to event discovery before selecting a ticket. */}
      <Link
        href="/"
        className="inline-flex h-11 items-center gap-1 self-start rounded-lg border border-blue-700 bg-white px-4 font-medium text-blue-700 transition-colors hover:bg-blue-50 0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span aria-hidden="true"></span> Back
      </Link>
      <EventHeader event={event} />
      {/* Choose ticket types and quantities for this event. */}
      <TicketSelector
        event={event}
        orders={orders}
        quantities={quantities}
        onChange={(ticketId, quantity) => setQuantities((prev) => ({ ...prev, [ticketId]: quantity }))}
      />
      {/* Keep the running subtotal and checkout action visible at the bottom of the page. */}
      <div className="fixed inset-x-0 bottom-0 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3">
          <div aria-live="polite">
            <p className="text-xs text-slate-600">Total</p>
            <p className="text-xl font-bold">{subtotal === 0 ? (hasTickets ? 'Free' : formatNaira(0)) : formatNaira(subtotal)}</p>
          </div>
          <button
            type="button"
            disabled={!hasTickets}
            onClick={handleContinue}
            className="h-12 rounded-lg bg-orange-700 px-6 font-bold text-white hover:bg-orange-800 disabled:cursor-not-allowed disabled:bg-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"
          >
            Get tickets
          </button>
        </div>
      </div>
    </main>
  );
}