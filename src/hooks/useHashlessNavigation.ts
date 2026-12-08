'use client';

import { useEffect } from 'react';
import { LEGACY_ANCHORS } from '@/config/constants';

function resolveTarget(hash: string) {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  if (!id) return null;
  return document.getElementById(LEGACY_ANCHORS[id] ?? id);
}

function goTo(target: HTMLElement, smooth: boolean) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: smooth && !reduced ? 'smooth' : 'auto', block: 'start' });
  if (!target.matches('a, button, input, select, textarea, [tabindex]'))
    target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

function clearHash() {
  if (window.location.hash)
    history.replaceState(history.state, '', window.location.pathname + window.location.search);
}

export function useHashlessNavigation() {
  useEffect(() => {
    const fromUrl = () => {
      const target = resolveTarget(window.location.hash);
      if (target) goTo(target, false);
      clearHash();
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const link = (e.target as Element | null)?.closest('a');
      const href = link?.getAttribute('href');
      if (!href?.startsWith('#')) return;
      const target = resolveTarget(href);
      if (!target) return;
      e.preventDefault();
      goTo(target, true);
    };

    fromUrl();
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', fromUrl);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', fromUrl);
    };
  }, []);
}
