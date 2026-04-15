import { useSyncExternalStore } from 'react';

const KEY = 'fc_cart';

function readCart() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeCart(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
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
  const cart = readCart();
  const fp = cart
    .map((i) => `${i?.id || i?._id}:${i?.quantity || 0}`)
    .filter(Boolean)
    .sort()
    .join('|');
  return fp;
}

function getServerSnapshot() {
  return '';
}

export function useCart() {
  const fingerprint = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = readCart();
  const ids = new Set(items.map((i) => i?.id || i?._id).filter(Boolean));
  const totalItems = items.reduce((sum, i) => sum + (Number(i.quantity) || 0), 0);
  const subtotal = items.reduce((sum, i) => {
    const price = Number(i.priceAfterDiscount ?? i.price) || 0;
    const qty = Number(i.quantity) || 0;
    return sum + price * qty;
  }, 0);
  return {
    items,
    totalItems,
    subtotal,
    has: (id) => ids.has(id),
    fingerprint,
  };
}

export function addToCart(product, quantity = 1) {
  const id = product?.id || product?._id;
  if (!id) return;
  const q = Math.max(1, Number(quantity) || 1);
  const cart = readCart();
  const idx = cart.findIndex((i) => (i?.id || i?._id) === id);
  if (idx >= 0) {
    const next = [...cart];
    next[idx] = { ...next[idx], quantity: (Number(next[idx].quantity) || 0) + q };
    writeCart(next);
    return;
  }
  writeCart([{ ...product, quantity: q }, ...cart]);
}

export function setCartQuantity(id, quantity) {
  if (!id) return;
  const q = Math.max(1, Number(quantity) || 1);
  const cart = readCart();
  const idx = cart.findIndex((i) => (i?.id || i?._id) === id);
  if (idx < 0) return;
  const next = [...cart];
  next[idx] = { ...next[idx], quantity: q };
  writeCart(next);
}

export function incCart(id) {
  if (!id) return;
  const cart = readCart();
  const idx = cart.findIndex((i) => (i?.id || i?._id) === id);
  if (idx < 0) return;
  const next = [...cart];
  next[idx] = { ...next[idx], quantity: (Number(next[idx].quantity) || 0) + 1 };
  writeCart(next);
}

export function decCart(id) {
  if (!id) return;
  const cart = readCart();
  const idx = cart.findIndex((i) => (i?.id || i?._id) === id);
  if (idx < 0) return;
  const cur = Number(cart[idx].quantity) || 0;
  const nextQty = Math.max(1, cur - 1);
  const next = [...cart];
  next[idx] = { ...next[idx], quantity: nextQty };
  writeCart(next);
}

export function removeFromCart(id) {
  if (!id) return;
  const cart = readCart();
  writeCart(cart.filter((i) => (i?.id || i?._id) !== id));
}

export function clearCart() {
  writeCart([]);
}

