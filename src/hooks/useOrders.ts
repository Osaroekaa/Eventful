'use client';

import { useMemo, useSyncExternalStore } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { parseOrders, readRawOrders, saveOrder, subscribeToOrders } from '@/lib/order';

const getServerSnapshot = () => '';

// Read all browser orders for shared stock calculations, and expose only this account's orders for display.
export function useOrders() {
  const raw = useSyncExternalStore(subscribeToOrders, readRawOrders, getServerSnapshot);
  const { user, ready } = useAuth();

  // Everyone's orders in this browser: used for tickets left, which is shared stock.
  const orders = useMemo(() => parseOrders(raw), [raw]);
  // Only the signed-in user's orders: used for the header count and My tickets.
  const myOrders = useMemo(
    () => (user ? orders.filter((order) => order.userId === user.id) : []),
    [orders, user],
  );

  return {
    orders,
    myOrders,
    ready,
    addOrder: saveOrder,
    getOrder: (reference: string) => myOrders.find((order) => order.reference === reference),
  };
}