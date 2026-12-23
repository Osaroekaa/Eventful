import { TicketRow } from '@/components/event-details/TicketRow';
import { getRemaining } from '@/lib/availability';
import type { Event, Order } from '@/types';

type Props = {
  event: Event;
  orders: Order[];
  quantities: Record<string, number>;
  onChange: (ticketId: string, quantity: number) => void;
};

// Render one ticket row per ticket type and pass along its current stock and selected amount.
export function TicketSelector({ event, orders, quantities, onChange }: Props) {
  return (
    <section aria-labelledby="tickets-heading">
      <h2 id="tickets-heading" className="mb-3 text-lg font-bold">Choose tickets</h2>
      <ul className="flex flex-col gap-3">
        {event.tickets.map((ticket) => (
          <TicketRow
            key={ticket.id}
            ticket={ticket}
            remaining={getRemaining(event.id, ticket, orders)}
            quantity={quantities[ticket.id] ?? 0}
            onChange={(quantity) => onChange(ticket.id, quantity)}
          />
        ))}
      </ul>
    </section>
  );
}