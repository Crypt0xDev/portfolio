'use client';

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar, sectionIds, type SectionId } from '@/components/navbar';
import { About, Contact, Education, Hero, Projects } from '@/components/sections';
import { useLang } from '@/i18n';

const legacyAnchors: Record<string, string> = {
  experiencia: 'formacion',
};

function scrollToLegacyHash() {
  const target = legacyAnchors[window.location.hash.slice(1)];
  if (!target) return;
  history.replaceState(null, '', `#${target}`);
  document.getElementById(target)?.scrollIntoView();
}

export default function Home() {
  const { t } = useLang();
  const [active, setActive] = useState<SectionId>('inicio');

  useEffect(() => {
    scrollToLegacyHash();
    window.addEventListener('hashchange', scrollToLegacyHash);
    return () => window.removeEventListener('hashchange', scrollToLegacyHash);
  }, []);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setActive('contacto');
        return;
      }
      const line = window.innerHeight * 0.4;
      let current: SectionId = 'inicio';
      for (const id of sectionIds) {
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

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#proyectos"
        className="fixed left-4 top-4 z-80 -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black focus:translate-y-0"
      >
        {t.skipToContent}
      </a>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid absolute inset-0 h-[60vh]" />
      </div>
      <Navbar active={active} />
      <main className="mx-auto w-full max-w-4xl px-5 sm:px-6">
        <Hero />
        <Projects />
        <Education />
        <About />
        <Contact />
      </main>
    </MotionConfig>
  );
}
