'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { DetailsStep } from '@/components/checkout/DetailsStep';
import { OrderSummary, type SummaryLine } from '@/components/checkout/OrderSummary';
import { PaymentStep } from '@/components/checkout/PaymentStep';
import { ReviewStep } from '@/components/checkout/ReviewStep';
import { StepIndicator } from '@/components/checkout/StepIndicator';
import { useEvent } from '@/hooks/useEvent';
import { useOrders } from '@/hooks/useOrders';
import { ApiError } from '@/lib/api';
import { getMaxQuantity, getRemaining } from '@/lib/availability';
import { clearDraft, getServerDraft, parseDraft, readRawDraft, subscribeToDraft, type CheckoutDraft } from '@/lib/draft';
import { createReference } from '@/lib/order';
import { calculateTotals } from '@/lib/pricing';
import type { BuyerDetails, OrderLine } from '@/types';

type CheckoutStep = 'details' | 'review' | 'payment';

function isCheckoutDraft(draft: CheckoutDraft | null): draft is CheckoutDraft {
  return Boolean(
    draft &&
      typeof draft.eventId === 'string' &&
      draft.eventId.length > 0 &&
      draft.quantities &&
      typeof draft.quantities === 'object' &&
      !Array.isArray(draft.quantities) &&
      Object.values(draft.quantities).every((quantity) => Number.isSafeInteger(quantity) && quantity >= 0),
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const rawDraft = useSyncExternalStore(subscribeToDraft, readRawDraft, getServerDraft);
  const draft = useMemo(() => {
    if (rawDraft === undefined || rawDraft === null) return null;
    return parseDraft(rawDraft);
  }, [rawDraft]);
  const validDraft = isCheckoutDraft(draft) ? draft : null;
  const { data: event, isPending, isError, error, refetch } = useEvent(validDraft?.eventId);
  const { orders, ready, addOrder } = useOrders();
  const [step, setStep] = useState<CheckoutStep>('details');
  const [buyer, setBuyer] = useState<BuyerDetails | null>(null);

  const lines = useMemo<OrderLine[]>(() => {
    if (!event || !validDraft) return [];

    return event.tickets.flatMap((ticket) => {
      const quantity = validDraft.quantities[ticket.id];
      if (!Number.isSafeInteger(quantity) || quantity <= 0) return [];

      return [{ ticketId: ticket.id, name: ticket.name, unitPrice: ticket.price, quantity }];
    });
  }, [event, validDraft]);
  const summaryLines = useMemo<SummaryLine[]>(
    () => lines.map(({ name, unitPrice, quantity }) => ({ name, unitPrice, quantity })),
    [lines],
  );
  const totals = calculateTotals(lines);
  const unavailable = Boolean(
    event &&
      ready &&
      lines.some((line) => {
        const ticket = event.tickets.find((item) => item.id === line.ticketId);
        return !ticket || line.quantity > getMaxQuantity(getRemaining(event.id, ticket, orders));
      }),
  );

  const placeOrder = () => {
    if (!event || !buyer) return;

    const order = {
      reference: createReference(),
      eventId: event.id,
      eventTitle: event.title,
      eventStartsAt: event.startsAt,
      venue: event.venue,
      city: event.city,
      buyer,
      lines,
      ...totals,
      createdAt: new Date().toISOString(),
    };

    addOrder(order);
    clearDraft();
    router.push(`/orders/${order.reference}`);
  };

  if (rawDraft === undefined || (validDraft && (!ready || isPending))) {
    return <main className="mx-auto max-w-lg px-4 py-6" aria-busy="true"><div className="h-64 animate-pulse rounded-xl bg-slate-200" /></main>;
  }

  if (!validDraft) {
    return (
      <main className="mx-auto max-w-lg px-4 py-12 text-center">
        <h1 className="text-xl font-bold">No tickets to check out</h1>
        <p className="mt-2 text-slate-600">Choose tickets for an event before continuing.</p>
        <Link href="/" className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">Browse events</Link>
      </main>
    );
  }

  if (isError) {
    const notFound = error instanceof ApiError && error.status === 404;

    return (
      <main className="mx-auto max-w-lg px-4 py-12 text-center">
        <h1 className="text-xl font-bold">{notFound ? 'Event not found' : 'We could not load this event'}</h1>
        <p className="mt-2 text-slate-600">{notFound ? 'This event may have been removed, or the link is wrong.' : error.message}</p>
        {!notFound && <button type="button" onClick={() => refetch()} className="mt-6 rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">Try again</button>}
        {notFound && <Link href="/" className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">Browse events</Link>}
      </main>
    );
  }

  if (!event) return null;

  if (unavailable || lines.length === 0) {
    return (
      <main className="mx-auto max-w-lg px-4 py-12 text-center">
        <h1 className="text-xl font-bold">{unavailable ? 'Some tickets are no longer available' : 'No tickets selected'}</h1>
        <p className="mt-2 text-slate-600">Return to the event to choose available tickets.</p>
        <Link href={`/events/${event.id}`} className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">Choose tickets</Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-lg flex-col gap-5 px-4 py-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          href={`/events/${event.id}`}
          className="inline-flex h-11 items-center gap-2 self-start rounded-lg border border-blue-700 bg-white px-4 font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <span aria-hidden="true"></span> Back
        </Link>
        {step === 'review' && (
          <Link
            href={`/events/${event.id}`}
            className="inline-flex h-10 items-center rounded-lg border border-blue-700 bg-white px-3 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Change tickets
          </Link>
        )}
      </div>
      <div>
        <h1 className="text-2xl font-bold">Checkout</h1>
        <StepIndicator step={step === 'details' ? 1 : step === 'review' ? 2 : 3} total={3} />
      </div>
      {step === 'details' && (
        <>
          <OrderSummary
            title={event.title}
            startsAt={event.startsAt}
            venue={event.venue}
            city={event.city}
            lines={summaryLines}
            {...totals}
          />
          <DetailsStep initial={buyer} onSubmit={(details) => { setBuyer(details); setStep('review'); }} />
        </>
      )}
      {step === 'review' && buyer && (
        <ReviewStep
          title={event.title}
          startsAt={event.startsAt}
          venue={event.venue}
          city={event.city}
          lines={summaryLines}
          {...totals}
          buyer={buyer}
          isFree={totals.total === 0}
          onBack={() => setStep('details')}
          onContinue={() => totals.total === 0 ? placeOrder() : setStep('payment')}
        />
      )}
      {step === 'payment' && (
        <PaymentStep total={totals.total} onPaid={placeOrder} onBack={() => setStep('review')} />
      )}
    </main>
  );
}
