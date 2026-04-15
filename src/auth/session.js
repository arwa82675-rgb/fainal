import { useSyncExternalStore } from 'react';

const TOKEN_KEY = 'token';
const NAME_KEY = 'fc_user_name';
const EMAIL_KEY = 'fc_user_email';

const listeners = new Set();

function emit() {
  for (const l of listeners) l();
}

export function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function decodeJwtPayload(token) {
  try {
    const part = token.split('.')[1];
    if (!part) return null;
    const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64 + '==='.slice((b64.length + 3) % 4);
    const json = atob(pad);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function deriveNameFromEmail(email) {
  if (!email) return '';
  const left = String(email).split('@')[0] || '';
  const nice = left.replace(/[._-]+/g, ' ').trim();
  return nice ? nice : String(email);
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function getUser() {
  const token = getToken();
  const storedName = localStorage.getItem(NAME_KEY) || '';
  const storedEmail = localStorage.getItem(EMAIL_KEY) || '';

  if (!token && !storedName && !storedEmail) return null;

  const payload = token ? decodeJwtPayload(token) : null;
  const name =
    storedName ||
    payload?.name ||
    payload?.user?.name ||
    payload?.userName ||
    (storedEmail ? deriveNameFromEmail(storedEmail) : '');
  const email = storedEmail || payload?.email || payload?.user?.email || '';

  return { name: String(name || '').trim(), email: String(email || '').trim() };
}

export function setSession({ token, name, email }) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  if (typeof name === 'string' && name.trim()) localStorage.setItem(NAME_KEY, name.trim());
  if (typeof email === 'string' && email.trim()) localStorage.setItem(EMAIL_KEY, email.trim());
  emit();
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(NAME_KEY);
  localStorage.removeItem(EMAIL_KEY);
  emit();
}

/** Stable snapshot for useSyncExternalStore — must reuse the same object ref when data is unchanged. */
let sessionSnapshot = { token: '', user: null };
let lastSessionFingerprint = '';

function getSessionFingerprint() {
  return [
    localStorage.getItem(TOKEN_KEY) || '',
    localStorage.getItem(NAME_KEY) || '',
    localStorage.getItem(EMAIL_KEY) || '',
  ].join('\0');
}

function getSessionSnapshot() {
  const fp = getSessionFingerprint();
  if (fp !== lastSessionFingerprint) {
    lastSessionFingerprint = fp;
    sessionSnapshot = { token: getToken(), user: getUser() };
  }
  return sessionSnapshot;
}

const serverSnapshot = { token: '', user: null };

export function useSession() {
  return useSyncExternalStore(subscribe, getSessionSnapshot, () => serverSnapshot);
}

