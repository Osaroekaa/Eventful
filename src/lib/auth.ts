export type AuthUser = { id: string; name: string; email: string };
type StoredUser = AuthUser & { salt: string; passwordHash: string };
export type AuthResult = { ok: true } | { ok: false; error: string };

// These keys keep registered demo accounts and the currently signed-in user in this browser.
const USERS_KEY = 'eventful:users';
const SESSION_KEY = 'eventful:session';
const CHANGE_EVENT = 'eventful:auth-changed';

// Return clear errors to the form when browser storage or secure password hashing is unavailable.
const STORAGE_ERROR: AuthResult = {
  ok: false,
  error: 'Could not save your account. Check that your browser allows storage.',
};
const SECURE_ERROR: AuthResult = {
  ok: false,
  error: 'Your browser could not secure the password. Open the site over https and try again.',
};
const INVALID_LOGIN: AuthResult = { ok: false, error: 'Email or password is incorrect.' };

function readKey(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? '';
  } catch {
    return '';
  }
}

// Save a value and notify React components that auth data has changed.
function writeKey(key: string, value: string): boolean {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return true;
}

// Remove a saved value and notify React components that auth data has changed.
function removeKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export const readRawUsers = () => readKey(USERS_KEY);
export const readRawSession = () => readKey(SESSION_KEY);

// Convert saved JSON into user records; invalid or missing data means there are no accounts.
export function parseUsers(raw: string): StoredUser[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

// Listen for account changes from this page or another browser tab.
export function subscribeToAuth(onChange: () => void): () => void {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

/** Only allow redirects to pages inside this app. */
export function safeNext(next: string | null): string {
  return next && next.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\')
    ? next
    : '/';
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

// Generate random text used for user IDs and password salts.
function randomHex(byteCount = 16): string {
  return toHex(crypto.getRandomValues(new Uint8Array(byteCount)));
}

// Hash a password together with its unique salt so the plain password is not stored.
async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return toHex(new Uint8Array(digest));
}

// Create an account, reject duplicate email addresses, and sign in the new user.
export async function signUp(name: string, email: string, password: string): Promise<AuthResult> {
  const salt = randomHex();
  let passwordHash: string;
  try {
    passwordHash = await hashPassword(password, salt);
  } catch {
    return SECURE_ERROR;
  }

  const users = parseUsers(readRawUsers());
  const normalised = normaliseEmail(email);
  if (users.some((user) => user.email === normalised)) {
    return { ok: false, error: 'An account with this email already exists. Log in instead.' };
  }

  const user: StoredUser = {
    id: `usr-${randomHex(8)}`,
    name: name.trim(),
    email: normalised,
    salt,
    passwordHash,
  };

  if (!writeKey(USERS_KEY, JSON.stringify([...users, user]))) return STORAGE_ERROR;
  if (!writeKey(SESSION_KEY, user.id)) return STORAGE_ERROR;
  return { ok: true };
}

// Find an account by email and compare the submitted password with its saved hash.
export async function logIn(email: string, password: string): Promise<AuthResult> {
  const user = parseUsers(readRawUsers()).find((item) => item.email === normaliseEmail(email));
  if (!user) return INVALID_LOGIN;

  let passwordHash: string;
  try {
    passwordHash = await hashPassword(password, user.salt);
  } catch {
    return SECURE_ERROR;
  }
  if (passwordHash !== user.passwordHash) return INVALID_LOGIN;

  return writeKey(SESSION_KEY, user.id) ? { ok: true } : STORAGE_ERROR;
}

// Signing out removes only the current session; the saved account remains in this browser.
export function logOut(): void {
  removeKey(SESSION_KEY);
}