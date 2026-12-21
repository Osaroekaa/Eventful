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

export function readRawDraft(): string | null {
  try {
    return window.sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

/** On the server there is no storage, so the draft is "not loaded yet". */
export function getServerDraft(): string | null | undefined {
  return undefined;
}

export function subscribeToDraft(): () => void {
  return () => undefined;
}

export function parseDraft(raw: string): CheckoutDraft | null {
  try {
    return JSON.parse(raw) as CheckoutDraft;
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