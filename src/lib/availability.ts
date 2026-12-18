import type { Order, TicketType } from '@/types';

export const MAX_PER_TICKET = 10;

export function getRemaining(eventId: string, ticket: TicketType, orders: Order[]): number {
  const sold = orders
    .filter((order) => order.eventId === eventId)
    .flatMap((order) => order.lines)
    .filter((line) => line.ticketId === ticket.id)
    .reduce((sum, line) => sum + line.quantity, 0);

  return Math.max(0, ticket.remaining - sold);
}

export function getMaxQuantity(remaining: number): number {
  return Math.min(remaining, MAX_PER_TICKET);
}