import Link from 'next/link';
import { formatEventDate, formatPrice, formatVenue } from '@/lib/format';
import type { Order } from '@/types';

// Summarise one purchased order and link the whole card to its confirmation.
export function OrderCard({ order }: { order: Order }) {
  // Count ticket quantities across all ticket types in this order.
  const count = order.lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <article className="relative flex flex-col gap-1 rounded-xl border border-slate-200 bg-white p-4 focus-within:ring-2 focus-within:ring-orange-700">
      <p className="text-xs font-bold text-orange-700">{order.reference}</p>
      <h2 className="text-lg font-bold">
        <Link href={`/orders/${order.reference}`} className="outline-none after:absolute after:inset-0">
          {order.eventTitle}
        </Link>
      </h2>
      <p className="text-sm text-slate-600">{formatEventDate(order.eventStartsAt)}</p>
      <p className="text-sm text-slate-600">{formatVenue(order.venue, order.city)}</p>
      <p className="mt-1 text-sm">
        {count} {count === 1 ? 'ticket' : 'tickets'} · <strong>{formatPrice(order.total)}</strong>
      </p>
    </article>
  );
}