'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { parseOrders, readRawOrders, saveOrder, subscribeToOrders } from '@/lib/order';

const getServerSnapshot = () => '';

export function useOrders() {
  // The raw string is a stable snapshot; parsing happens once per change.
  const raw = useSyncExternalStore(subscribeToOrders, readRawOrders, getServerSnapshot);
  const orders = useMemo(() => parseOrders(raw), [raw]);

  return {
    orders,
    addOrder: saveOrder,
    getOrder: (reference: string) => orders.find((order) => order.reference === reference),
  };
}