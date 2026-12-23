'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';

const LINKS = [
  { href: '/', label: 'Events' },
  { href: '/tickets', label: 'My tickets' },
];

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';

// Display the main navigation, the signed-in user's ticket count, and account action.
export function Header() {
  const pathname = usePathname();
  const { myOrders } = useOrders();
  const { user, ready, logOut } = useAuth();
  // Count every ticket line belonging to the current account for the navigation badge.
  const ticketCount = myOrders.reduce(
    (total, order) => total + order.lines.reduce((sum, line) => sum + line.quantity, 0),
    0,
  );

  return (
    <header className="bg-[#14213D] text-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className={`text-lg font-extrabold sm:text-xl ${focus}`}>
          Eventful
        </Link>
        {/* Keep the main pages easy to reach and show the ticket total beside My tickets. */}
        <nav aria-label="Main" className="flex items-center gap-3 text-sm sm:gap-5">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className={`flex items-center gap-2 py-3 aria-[current=page]:font-bold ${focus}`}
            >
              {label}
              {href === '/tickets' && ticketCount > 0 && (
                <span className="rounded-full bg-orange-700 px-2 py-0.5 text-xs font-bold">
                  <span className="sr-only">Tickets owned: </span>
                  {ticketCount}
                </span>
              )}
            </Link>
          ))}
          {ready &&
            (user ? (
              <button type="button" onClick={() => logOut()} className={`py-3 ${focus}`}>
                Log out
              </button>
            ) : (
              <Link href="/login" className={`py-3 ${focus}`}>
                Log in
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}