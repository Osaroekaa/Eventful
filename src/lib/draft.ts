export type CheckoutDraft = {
  eventId: string;
  quantities: Record<string, number>; // ticketId -> quantity
};

const KEY = 'eventful:draft';

export function saveDraft(draft: CheckoutDraft): void {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Storage can be blocked; checkout will ask the buyer to pick tickets again.
  }
}

export function readDraft(): CheckoutDraft | null {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CheckoutDraft) : null;
  } catch {
    return null;
  }
}

export function clearDraft(): void {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}