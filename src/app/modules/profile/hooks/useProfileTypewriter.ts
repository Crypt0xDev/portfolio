'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const TYPE_MS = 75;
const DELETE_MS = 40;
const HOLD_MS = 1700;

/** Escribe y borra cada palabra en bucle. Con movimiento reducido devuelve la primera palabra fija. */
export function useProfileTypewriter(words: string[]) {
  const reduced = useReducedMotion() ?? false;
  const [state, setState] = useState({ index: 0, length: words[0]?.length ?? 0, deleting: false });

  useEffect(() => {
    if (reduced || words.length === 0) return;
    const word = words[state.index % words.length];
    let delay = state.deleting ? DELETE_MS : TYPE_MS;
    let next = state;

    if (!state.deleting && state.length === word.length) {
      delay = HOLD_MS;
      next = { ...state, deleting: true };
    } else if (state.deleting && state.length === 0) {
      next = { index: (state.index + 1) % words.length, length: 0, deleting: false };
    } else {
      next = { ...state, length: state.length + (state.deleting ? -1 : 1) };
    }

    const id = window.setTimeout(() => setState(next), delay);
    return () => window.clearTimeout(id);
  }, [state, words, reduced]);

  if (reduced) return words[0] ?? '';
  return (words[state.index % words.length] ?? '').slice(0, state.length);
}
