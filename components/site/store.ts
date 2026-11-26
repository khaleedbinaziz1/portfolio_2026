'use client';

import { useSyncExternalStore } from 'react';

/* Tiny global store: has the intro (preloader) finished? */
let loaded = false;
const subs = new Set<() => void>();

export function markLoaded() {
  if (loaded) return;
  loaded = true;
  subs.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  subs.add(fn);
  return () => subs.delete(fn);
}

export function useLoaded() {
  return useSyncExternalStore(
    subscribe,
    () => loaded,
    () => false
  );
}

export const EASE = [0.16, 1, 0.3, 1] as const;
export const EASE_IO = [0.76, 0, 0.24, 1] as const;

export const SECTIONS = [
  { id: 'work', label: 'Work', n: '01' },
  { id: 'about', label: 'About', n: '02' },
  { id: 'experience', label: 'Experience', n: '03' },
  { id: 'stack', label: 'Stack', n: '04' },
  { id: 'contact', label: 'Contact', n: '05' },
] as const;
