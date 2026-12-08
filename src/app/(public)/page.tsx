'use client';

import { MotionConfig } from 'motion/react';
import { UiBackToTop } from '@/components/UiBackToTop';
import { UiNavbar } from '@/components/UiNavbar';
import { useActiveSection, useHashlessNavigation, useSpotlight } from '@/hooks';
import { useLang } from '@/lib/i18n';
import { UiAboutPage } from '../modules/about/UiAboutPage';
import { UiContactPage } from '../modules/contact/UiContactPage';
import { UiContactFooter } from '../modules/contact/ui/UiContactFooter';
import { UiEducationPage } from '../modules/education/UiEducationPage';
import { UiProfilePage } from '../modules/profile/UiProfilePage';
import { UiProjectPage } from '../modules/project/UiProjectPage';
import { UiSkillPage } from '../modules/skill/UiSkillPage';

export default function Home() {
  const { t } = useLang();
  const active = useActiveSection();
  useHashlessNavigation();
  const spotlight = useSpotlight<HTMLDivElement>();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-80 -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black focus:translate-y-0"
      >
        {t.skipToContent}
      </a>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="bg-grid absolute inset-0 h-[60vh]" />
        <div ref={spotlight} className="bg-grid-spot absolute inset-0" />
      </div>
      <UiNavbar active={active} />
      <main id="contenido" tabIndex={-1} className="outline-none mx-auto w-full max-w-[112rem] overflow-x-clip px-5 sm:px-8 lg:px-12 2xl:px-20">
        <UiProfilePage />
        <UiProjectPage />
        <UiSkillPage />
        <UiEducationPage />
        <UiAboutPage />
        <UiContactPage />
      </main>
      <UiContactFooter />
      <UiBackToTop />
    </MotionConfig>
  );
}
