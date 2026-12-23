'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { DetailsStep } from '@/components/checkout/DetailsStep';
import { PaymentStep } from '@/components/checkout/PaymentStep';
import { ReviewStep } from '@/components/checkout/ReviewStep';
import { StepIndicator } from '@/components/checkout/StepIndicator';
import { StateMessage } from '@/components/events/StateMessage';
import { useAuth } from '@/hooks/useAuth';
import { useEvent } from '@/hooks/useEvent';
import { useOrders } from '@/hooks/useOrders';
import { getMaxQuantity, getRemaining } from '@/lib/availability';
import {
  clearDraft,
  getServerDraft,
  parseDraft,
  readRawDraft,
  saveBuyerToDraft,
  subscribeToDraft,
} from '@/lib/draft';
import { createReference } from '@/lib/order';
import { calculateTotals } from '@/lib/pricing';
import type { BuyerDetails, Order } from '@/types';

const HEADINGS = { 1: 'Your details', 2: 'Review your order', 3: 'Payment' } as const;

// Give visitors a safe way back to events when there is no usable checkout draft.
function EmptyCart() {
  return (
    <main className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-xl font-bold">Your cart is empty</h1>
      <p className="mt-2 text-slate-600">Choose an event and some tickets to get started.</p>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">
        Browse events
      </Link>
    </main>
  );
}

// Manage the checkout steps, confirm stock, and save a completed order to this browser.
export default function CheckoutPage() {
  const router = useRouter();
  // Read the saved ticket selection from session storage and convert it into a typed draft.
  const raw = useSyncExternalStore<string | null | undefined>(subscribeToDraft, readRawDraft, getServerDraft);
  const draft = useMemo(() => (raw ? parseDraft(raw) : null), [raw]);
  const { data: event, isPending, isError, error, refetch } = useEvent(draft?.eventId);
  const { orders, addOrder } = useOrders();
  const { user } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [buyer, setBuyer] = useState<BuyerDetails | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const placed = useRef(false);

  // Move keyboard focus to the new heading each time checkout advances to another step.
  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  // Rebuild ticket lines from the draft and cap quantities to the stock still available.
  const lines = useMemo(() => {
    if (!event || !draft) return [];
    return event.tickets
      .map((ticket) => ({
        ticketId: ticket.id,
        name: ticket.name,
        unitPrice: ticket.price,
        quantity: Math.min(
          draft.quantities[ticket.id] ?? 0,
          getMaxQuantity(getRemaining(event.id, ticket, orders)),
        ),
      }))
      .filter((line) => line.quantity > 0);
  }, [event, draft, orders]);

  // Wait for browser storage and event data before deciding whether checkout can continue.
  if (raw === undefined || (draft && isPending)) {
    return <main className="mx-auto max-w-lg px-4 py-6" aria-busy="true"><div className="h-64 animate-pulse rounded-xl bg-slate-200" /></main>;
  }

  if (!draft) return <EmptyCart />;

  // Show a retry action when the event request fails.
  if (isError) {
    return (
      <main className="mx-auto max-w-lg px-4 py-6">
        <StateMessage title="We could not load your order" message={error.message} actionLabel="Try again" onAction={() => refetch()} />
      </main>
    );
  }

  if (!event) return <EmptyCart />;
  if (lines.length === 0) return <EmptyCart />;

  // Calculate the totals once and skip the payment screen for free orders.
  const totals = calculateTotals(lines);
  const isFree = totals.total === 0;
  const totalSteps = isFree ? 2 : 3;

  // Save buyer details and require an account before allowing the order to be placed.
  const handleDetails = (details: BuyerDetails) => {
    setBuyer(details);
    if (!user) {
      // Keep what they typed, then send them to sign up and bring them back here.
      saveBuyerToDraft(details);
      router.push('/signup?next=/checkout');
      return;
    }
    setStep(2);
  };

  // Create and store a single order, then navigate to its confirmation page.
  const placeOrder = () => {
    if (!buyer || placed.current) return;
    if (!user) {
      router.push('/login?next=/checkout');
      return;
    }
    placed.current = true;

    const order: Order = {
      reference: createReference(),
      userId: user.id,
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

  // Prefer details entered in this visit, then the saved draft, then the signed-in profile.
  const detailsStart =
    buyer ?? draft.buyer ?? (user ? { name: user.name, email: user.email, phone: '' } : null);

  return (
    <main className="mx-auto flex max-w-lg flex-col gap-5 px-4 py-6">
      {/* Show progress and the current step's heading. */}
      <StepIndicator step={step} total={totalSteps} />
      <h1 ref={headingRef} tabIndex={-1} className="text-2xl font-bold outline-none">{HEADINGS[step]}</h1>

      {/* Step one collects the buyer's contact details. */}
      {step === 1 && <DetailsStep initial={detailsStart} onSubmit={handleDetails} />}

      {/* Step two lets the buyer confirm the order before placing or paying for it. */}
      {step === 2 && buyer && (
        <ReviewStep
          title={event.title}
          startsAt={event.startsAt}
          venue={event.venue}
          city={event.city}
          lines={lines}
          {...totals}
          buyer={buyer}
          isFree={isFree}
          onBack={() => setStep(1)}
          onContinue={isFree ? placeOrder : () => setStep(3)}
        />
      )}

      {/* Step three simulates payment for paid orders only. */}
      {step === 3 && <PaymentStep total={totals.total} onPaid={placeOrder} onBack={() => setStep(2)} />}
    </main>
  );
}