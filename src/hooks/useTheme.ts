'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { EVENTS, STORAGE_KEYS } from '@/config/constants';

export type Theme = 'light' | 'dark';

function subscribe(cb: () => void) {
  function onStorage(e: StorageEvent) {
    if (e.key !== STORAGE_KEYS.theme || (e.newValue !== 'light' && e.newValue !== 'dark')) return;
    document.documentElement.setAttribute('data-theme', e.newValue);
    cb();
  }
  window.addEventListener(EVENTS.theme, cb);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENTS.theme, cb);
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
const getServerSnapshot = (): Theme => 'dark';

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setTheme = useCallback((t: Theme) => {
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem(STORAGE_KEYS.theme, t);
    } catch {}
    window.dispatchEvent(new Event(EVENTS.theme));
  }, []);

  const toggle = useCallback(() => {
    setTheme(getSnapshot() === 'light' ? 'dark' : 'light');
  }, [setTheme]);

  return { theme, setTheme, toggle };
}
