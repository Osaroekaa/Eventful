import type { Order } from '@/types';

const STORAGE_KEY = 'eventful:orders';
const CHANGE_EVENT = 'eventful:orders-changed';
const REFERENCE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no look-alikes (0/O, 1/I/L)

// Create a short, random order reference that avoids characters easy to confuse.
export function createReference(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  const code = Array.from(bytes, (b) => REFERENCE_CHARS[b % REFERENCE_CHARS.length]).join('');
  return `EVT-${code}`;
}

// Read all orders saved in this browser.
export function readRawOrders(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

// Parse saved order JSON; invalid data is treated as an empty order list.
export function parseOrders(raw: string): Order[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Order[]) : [];
  } catch {
    return [];
  }
}

// Add a new order to the front of the saved list so the newest appears first.
export function saveOrder(order: Order): void {
  const next = [order, ...parseOrders(readRawOrders())]; // newest first
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Refresh order views when local storage changes in this tab or another tab.
export function subscribeToOrders(onChange: () => void): () => void {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}