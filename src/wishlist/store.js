import { useSyncExternalStore } from 'react';

const KEY = 'fc_wishlist';

function readList() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new StorageEvent('storage', { key: KEY }));
  listeners.forEach((l) => l());
}

const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = (e) => {
    if (e.key === KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot() {
  const list = readList();
  const ids = list.map((p) => p?.id || p?._id).filter(Boolean).sort();
  return ids.join('|');
}

function getServerSnapshot() {
  return '';
}

export function useWishlist() {
  const fingerprint = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = readList();
  const ids = new Set(items.map((p) => p?.id || p?._id).filter(Boolean));
  return {
    items,
    count: items.length,
    has: (id) => ids.has(id),
    fingerprint,
  };
}

export function addToWishlist(product) {
  const id = product?.id || product?._id;
  if (!id) return;
  const list = readList();
  if (list.some((p) => (p?.id || p?._id) === id)) return;
  writeList([product, ...list]);
}

export function removeFromWishlist(id) {
  if (!id) return;
  const list = readList();
  writeList(list.filter((p) => (p?.id || p?._id) !== id));
}

export function toggleWishlist(product) {
  const id = product?.id || product?._id;
  if (!id) return;
  const list = readList();
  const exists = list.some((p) => (p?.id || p?._id) === id);
  writeList(exists ? list.filter((p) => (p?.id || p?._id) !== id) : [product, ...list]);
}

