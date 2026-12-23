'use client';

import { useMemo, useSyncExternalStore } from 'react';
import {
  logIn,
  logOut,
  parseUsers,
  readRawSession,
  readRawUsers,
  signUp,
  subscribeToAuth,
  type AuthUser,
} from '@/lib/auth';

const getServerSnapshot = () => '';
const subscribeNever = () => () => undefined;

// Keep the signed-in user in sync with browser storage and expose the account actions.
export function useAuth() {
  const rawUsers = useSyncExternalStore(subscribeToAuth, readRawUsers, getServerSnapshot);
  const sessionId = useSyncExternalStore(subscribeToAuth, readRawSession, getServerSnapshot);
  const ready = useSyncExternalStore(subscribeNever, () => true, () => false);

  // Match the saved session ID to an account, exposing only non-secret user details.
  const user = useMemo<AuthUser | null>(() => {
    const found = parseUsers(rawUsers).find((item) => item.id === sessionId);
    return found ? { id: found.id, name: found.name, email: found.email } : null;
  }, [rawUsers, sessionId]);

  return { user, ready, signUp, logIn, logOut };
}