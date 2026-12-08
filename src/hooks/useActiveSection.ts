'use client';

import { useEffect, useState } from 'react';
import { SECTION_IDS, type SectionId } from '@/config/constants';

export function useActiveSection() {
  const [active, setActive] = useState<SectionId>(SECTION_IDS[0]);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }
      const line = window.innerHeight * 0.4;
      let current: SectionId = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    }
    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return active;
}
