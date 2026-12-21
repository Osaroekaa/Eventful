'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { parseOrders, readRawOrders, saveOrder, subscribeToOrders } from '@/lib/order';

const getServerSnapshot = () => '';
const subscribeNever = () => () => undefined;

export function useOrders() {
  const raw = useSyncExternalStore(subscribeToOrders, readRawOrders, getServerSnapshot);
  const ready = useSyncExternalStore(subscribeNever, () => true, () => false);
  const orders = useMemo(() => parseOrders(raw), [raw]);

  return {
    orders,
    ready,
    addOrder: saveOrder,
    getOrder: (reference: string) => orders.find((order) => order.reference === reference),
  };
}