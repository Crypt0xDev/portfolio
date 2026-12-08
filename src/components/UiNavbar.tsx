'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { SECTION_IDS, type SectionId } from '@/config/constants';
import { UiLogo } from '@/components/UiLogo';
import { useTheme } from '@/hooks';
import { useLang } from '@/lib/i18n';

export function UiNavbar({ active }: { active: SectionId }) {
  const { t, lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  const other = lang === 'es' ? 'en' : 'es';

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-2 sm:top-4 sm:px-4">
      <nav
        aria-label={t.menuLabel}
        className="glass relative flex max-w-full items-center gap-0.5 rounded-full border border-white/10 p-1 sm:gap-1 sm:p-1.5"
      >
        {SECTION_IDS.map((id) => {
          const isActive = active === id;
          const isHome = id === 'inicio';
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={isActive ? 'location' : undefined}
              aria-label={isHome ? t.nav[id] : undefined}
              className={`relative whitespace-nowrap rounded-full text-xs font-medium transition-colors sm:text-sm ${
                isHome
                  ? 'group/logo hidden size-9 items-center justify-center sm:flex'
                  : id === 'habilidades'
                    ? 'hidden px-3.5 py-2 md:inline-block'
                    : 'px-2 py-2 sm:px-3.5'
              } ${isActive ? 'text-white' : 'text-(--text-muted) hover:text-white'}`}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-white/10"
                  transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                />
              )}
              {isHome ? (
                <UiLogo className="size-6 transition-transform duration-300 group-hover/logo:-rotate-6 group-hover/logo:scale-110" />
              ) : (
                t.nav[id]
              )}
            </a>
          );
        })}

        <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-white/10 sm:mx-1" />

        <button
          type="button"
          onClick={() => setLang(other)}
          aria-label={t.switchLang}
          title={t.switchLang}
          lang={other}
          className="inline-flex h-9 min-w-9 items-center justify-center rounded-full font-mono text-xs uppercase text-(--text-muted) transition hover:bg-white/10 hover:text-white"
        >
          {other}
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={theme === 'dark' ? t.themeToLight : t.themeToDark}
          title={theme === 'dark' ? t.themeToLight : t.themeToDark}
          className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full text-(--text-muted) transition hover:bg-white/10 hover:text-white"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="inline-flex"
            >
              {theme === 'dark' ? (
                <Moon className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" aria-hidden="true" />
              )}
            </motion.span>
          </AnimatePresence>
        </button>

        <span
          aria-hidden="true"
          className="scroll-progress pointer-events-none absolute inset-x-6 -bottom-px h-0.5 rounded-full bg-linear-to-r from-(--brand) to-(--brand-2)"
        />
      </nav>
    </header>
  );
}
