'use client';

import Link from 'next/link';
import { OrderCard } from '@/components/tickets/OrderCard';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';

const primaryLink =
  'inline-block rounded-lg bg-orange-700 px-6 py-3 font-bold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700';

// Show only the signed-in user's ticket orders, or guide them to sign in or buy tickets.
export default function TicketsPage() {
  const { myOrders, ready } = useOrders();
  const { user } = useAuth();

  return (
    <main className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="text-2xl font-bold">My tickets</h1>
      {/* Display the current account name once browser auth has loaded. */}
      {ready && user && <p className="mb-4 text-sm text-slate-600">Signed in as {user.name}</p>}

      {/* Show a placeholder until the browser has finished reading saved account data. */}
      {!ready && <div className="mt-4 h-32 animate-pulse rounded-xl bg-slate-200" aria-busy="true" />}

      {/* Ask signed-out visitors to log in or create an account before viewing tickets. */}
      {ready && !user && (
        <div className="py-16 text-center">
          <p className="text-lg font-bold">Log in to see your tickets</p>
          <p className="mt-1 text-slate-600">Tickets are saved to your account in this browser.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/login?next=/tickets" className={primaryLink}>Log in</Link>
            <Link href="/signup?next=/tickets" className="rounded-lg border border-slate-400 bg-white px-6 py-3 font-bold hover:bg-slate-100">Sign up</Link>
          </div>
        </div>
      )}

      {/* Offer the event list when this account has not made an order yet. */}
      {ready && user && myOrders.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg font-bold">No tickets yet</p>
          <p className="mt-1 text-slate-600">When you buy tickets, they will show up here.</p>
          <Link href="/" className={`mt-6 ${primaryLink}`}>Browse events</Link>
        </div>
      )}

      {/* List the orders that belong to the current account. */}
      {ready && user && myOrders.length > 0 && (
        <ul className="flex flex-col gap-3">
          {myOrders.map((order) => (
            <li key={order.reference}><OrderCard order={order} /></li>
          ))}
        </ul>
      )}
    </main>
  );
}