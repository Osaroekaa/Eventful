'use client';

import Link from 'next/link';
import { OrderCard } from '@/components/tickets/OrderCard';
import { useOrders } from '@/hooks/useOrders';

export default function TicketsPage() {
  const { orders, ready } = useOrders();

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="mb-4 text-2xl font-bold">My tickets</h1>

      {!ready && <div className="h-32 animate-pulse rounded-xl bg-slate-200" aria-busy="true" />}

      {ready && orders.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg font-bold">No tickets yet</p>
          <p className="mt-1 text-slate-600">When you buy tickets, they will show up here.</p>
          <Link href="/" className="mt-6 inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white">
            Browse events
          </Link>
        </div>
      )}

      {ready && orders.length > 0 && (
        <ul className="flex flex-col gap-3">
          {orders.map((order) => (
            <li key={order.reference}><OrderCard order={order} /></li>
          ))}
        </ul>
      )}
    </main>
  );
}