'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { use } from 'react';
import { OrderSummary } from '@/components/checkout/OrderSummary';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { formatNaira } from '@/lib/format';

// Find an order for the signed-in user and show its confirmation and price breakdown.
export default function ConfirmationPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = use(params);
  const { ready, getOrder } = useOrders();
  const { user } = useAuth();

  // Wait until browser storage has loaded so a saved order is not mistaken for a missing one.
  if (!ready) {
    return <main className="mx-auto max-w-lg px-4 py-6" aria-busy="true"><div className="h-64 animate-pulse rounded-xl bg-slate-200" /></main>;
  }

  // Require the account that owns the order before displaying buyer and ticket details.
  if (!user) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-xl font-bold">Log in to view this order</h1>
        <Link href={`/login?next=/orders/${reference}`} className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">
          Log in
        </Link>
      </main>
    );
  }

  const order = getOrder(reference);
  if (!order) notFound();

  return (
    <main className="mx-auto flex max-w-lg flex-col gap-5 px-4 py-6">
      {/* Show the reference the buyer can present at the event entrance. */}
      <div className="text-center">
        <h1 className="text-2xl font-bold">You are going!</h1>
        <p className="mt-1 text-slate-600">Show this reference at the gate.</p>
      </div>
      <div className="rounded-xl border-2 border-dashed border-[#14213D] bg-white p-4 text-center">
        <p className="text-xs text-slate-600">Order reference</p>
        <p className="text-2xl font-extrabold tracking-widest sm:text-3xl">{order.reference}</p>
      </div>
      {/* Repeat the confirmed event and price details, then link to the saved ticket list. */}
      <OrderSummary
        title={order.eventTitle}
        startsAt={order.eventStartsAt}
        venue={order.venue}
        city={order.city}
        lines={order.lines}
        subtotal={order.subtotal}
        fee={order.fee}
        total={order.total}
      />
      <p className="text-center text-sm text-slate-600">
        {order.total === 0 ? 'Free order' : `Amount paid: ${formatNaira(order.total)}`}
      </p>
      <Link href="/tickets" className="h-12 rounded-lg bg-orange-700 text-center font-bold leading-12 text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700">
        View my tickets
      </Link>
      <Link href="/" className="text-center font-medium text-orange-700 underline">Browse more events</Link>
    </main>
  );
}