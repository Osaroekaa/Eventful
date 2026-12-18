'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useOrders } from '@/hooks/useOrders';

const LINKS = [
  { href: '/', label: 'Events' },
  { href: '/tickets', label: 'My tickets' },
];

export function Header() {
  const pathname = usePathname();
  const { orders } = useOrders();
  const ticketCount = orders.reduce(
    (total, order) => total + order.lines.reduce((sum, line) => sum + line.quantity, 0),
    0,
  );

  return (
    <header className="bg-[#14213D] text-white">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Eventful
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-sm">
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="flex items-center gap-2 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-[current=page]:font-bold"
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
        </nav>
      </div>
    </header>
  );
}