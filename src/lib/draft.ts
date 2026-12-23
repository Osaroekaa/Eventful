import type { BuyerDetails } from '@/types';

export type CheckoutDraft = {
  eventId: string;
  quantities: Record<string, number>; // ticketId -> quantity
  buyer?: BuyerDetails;
};

// Keep the in-progress ticket selection and buyer details for this browser tab.
const KEY = 'eventful:draft';

// Save the checkout draft before moving between event selection and checkout pages.
export function saveDraft(draft: CheckoutDraft): void {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Storage can be blocked; checkout will ask the buyer to pick tickets again.
  }
}

// Read the saved draft as text so the caller can parse it safely.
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

// Parse saved draft JSON; malformed data is treated as an unusable draft.
export function parseDraft(raw: string): CheckoutDraft | null {
  try {
    return JSON.parse(raw) as CheckoutDraft;
  } catch {
    return null;
  }
}

// Remove the completed or abandoned checkout draft from this tab.
export function clearDraft(): void {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
}

// Preserve the ticket selection while adding the buyer's details to the same draft.
export function saveBuyerToDraft(buyer: BuyerDetails): void {
  const raw = readRawDraft();
  const draft = raw ? parseDraft(raw) : null;
  if (draft) saveDraft({ ...draft, buyer });
}