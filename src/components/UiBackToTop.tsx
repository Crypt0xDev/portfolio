'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLang } from '@/lib/i18n';

export function UiBackToTop() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <a
      href="#inicio"
      aria-label={t.backToTop}
      className="glass animate-in fade-in zoom-in-75 fixed bottom-5 right-5 z-40 flex size-12 items-center justify-center rounded-full border border-white/15 text-white shadow-lg shadow-black/30 duration-200 sm:hidden"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </a>
  );
}
