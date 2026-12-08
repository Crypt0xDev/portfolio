'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const THEME_EVENT = 'themechange';

function subscribe(cb: () => void) {
  function onStorage(e: StorageEvent) {
    if (e.key !== 'theme' || (e.newValue !== 'light' && e.newValue !== 'dark')) return;
    document.documentElement.setAttribute('data-theme', e.newValue);
    cb();
  }
  window.addEventListener(THEME_EVENT, cb);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, cb);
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
      localStorage.setItem('theme', t);
    } catch {}
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggle = useCallback(() => {
    setTheme(getSnapshot() === 'light' ? 'dark' : 'light');
  }, [setTheme]);

  return { theme, setTheme, toggle };
}
