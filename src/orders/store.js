import { useSyncExternalStore } from 'react';

const KEY = 'fc_orders';

function readOrders() {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(list) {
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
  const orders = readOrders();
  return String(orders.length);
}

function getServerSnapshot() {
  return '0';
}

export function useOrders() {
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const orders = readOrders();
  return { orders, count: orders.length };
}

export function createOrder({ items, total, paymentMethod }) {
  const id = `ord_${Date.now()}`;
  const order = {
    id,
    createdAt: new Date().toISOString(),
    items: Array.isArray(items) ? items : [],
    total: Number(total) || 0,
    paymentMethod: paymentMethod || 'cod',
    status: 'placed',
  };
  const list = readOrders();
  writeOrders([order, ...list]);
  return order;
}

