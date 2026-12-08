'use client';

import { useSyncExternalStore } from 'react';

function subscribe(cb: () => void) {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
}

/** Hora actual en la zona indicada, en formato HH:MM. En el servidor devuelve una cadena vacía. */
export function useContactLocalTime(timeZone: string, locale: string) {
  return useSyncExternalStore(
    subscribe,
    () => new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(new Date()),
    () => '',
  );
}
