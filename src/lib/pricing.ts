import type { OrderLine } from '@/types';

export const SERVICE_FEE_RATE = 0.03;

export function calculateSubtotal(lines: Pick<OrderLine, 'unitPrice' | 'quantity'>[]): number {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
}

/** 3% of the subtotal, rounded to the nearest naira. Free orders have no fee. */
export function calculateFee(subtotal: number): number {
  return subtotal === 0 ? 0 : Math.round(subtotal * SERVICE_FEE_RATE);
}

export function calculateTotals(lines: Pick<OrderLine, 'unitPrice' | 'quantity'>[]) {
  const subtotal = calculateSubtotal(lines);
  const fee = calculateFee(subtotal);
  return { subtotal, fee, total: subtotal + fee };
}