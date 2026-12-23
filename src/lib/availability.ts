import type { Order, TicketType } from '@/types';

export const MAX_PER_TICKET = 10;

// Subtract this browser's purchases of the ticket type from the event's starting stock.
export function getRemaining(eventId: string, ticket: TicketType, orders: Order[]): number {
  const sold = orders
    .filter((order) => order.eventId === eventId)
    .flatMap((order) => order.lines)
    .filter((line) => line.ticketId === ticket.id)
    .reduce((sum, line) => sum + line.quantity, 0);

  return Math.max(0, ticket.remaining - sold);
}

// The buyer can select no more than the remaining stock or the per-type purchase limit.
export function getMaxQuantity(remaining: number): number {
  return Math.min(remaining, MAX_PER_TICKET);
}