"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Copy, Eye, Mail, X } from "lucide-react";
import {
  type Certificate,
  about,
  certificates,
  profile,
  projects,
  skills,
} from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "@/components/brand-icons";
import { TechMarquee } from "@/components/tech-marquee";
import { useLang } from "@/i18n";

/*
 * Una sola columna de lectura (max-w-4xl), superficies sólidas con borde de 1 px y un acento
 * violeta reservado para lo importante y lo interactivo. El movimiento se limita a orientar:
 * la píldora del menú, el visor del certificado y la lista de "Ver más proyectos".
 */

type Project = (typeof projects)[number];
const featured = projects.filter((p) => p.featured);
const others = projects.filter((p) => !p.featured);

const btnPrimary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition hover:bg-white/85 active:scale-[0.98]";
const btnSecondary =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 px-4 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/5 active:scale-[0.98]";

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <h2 className="mb-8 flex items-baseline gap-3 text-2xl font-bold tracking-tight text-white sm:mb-10 sm:text-3xl">
      <span className="font-mono text-sm font-medium text-(--accent)">{index}</span>
      {title}
    </h2>
  );
}

function ExternalLink({
  href,
  className,
  label,
  children,
}: {
  href: string;
  className: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={className}>
      {children}
    </a>
  );
}

/* ---------------------------------- Presentación ---------------------------------- */

export function Hero() {
  const { t, lang } = useLang();

  return (
    <section id="inicio" className="pb-6 pt-24 sm:pb-20 sm:pt-36">
      <div className="flex items-center gap-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/me.jpg"
          alt={profile.name}
          width={96}
          height={96}
          className="h-16 w-16 shrink-0 rounded-full border-2 border-(--accent)/60 object-cover object-top sm:h-20 sm:w-20"
        />
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          {profile.available ? t.available : t.busy}
        </p>
      </div>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-6xl">
        {t.greeting} <span className="text-(--accent)">{profile.name}</span>
      </h1>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-(--muted) sm:text-xl">
        <span className="font-semibold text-white">{profile.headline[lang]}</span>{" "}
        {profile.intro[lang]}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a href="#proyectos" className={`${btnPrimary} group min-h-12 px-6 text-base`}>
          {t.viewProjects}
          <ArrowDown
            className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
        <ExternalLink href={profile.links.github} className={`${btnSecondary} min-h-12`}>
          <GitHubIcon className="h-4 w-4" /> GitHub
        </ExternalLink>
        {profile.links.linkedin && (
          <ExternalLink href={profile.links.linkedin} className={`${btnSecondary} min-h-12`}>
            <LinkedInIcon className="h-4 w-4" /> LinkedIn
          </ExternalLink>
        )}
      </div>
    </section>
  );
}

/* ----------------------------------- Proyectos ----------------------------------- */

function ProjectActions({ p }: { p: Project }) {
  const { t, lang } = useLang();
  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {p.demo && (
          <ExternalLink href={p.demo} label={`${t.tryDemo}: ${p.title}`} className={btnPrimary}>
            {t.tryDemo} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ExternalLink>
        )}
        {p.href && (
          <ExternalLink
            href={p.href}
            label={`${p.related ? t.viewFrontend : t.viewCode}: ${p.title}`}
            className={btnSecondary}
          >
            <GitHubIcon className="h-4 w-4" /> {p.related ? t.viewFrontend : t.viewCode}
          </ExternalLink>
        )}
        {p.related?.map((r) => (
          <ExternalLink
            key={r.href}
            href={r.href}
            label={`${r.label[lang]}: ${p.title}`}
            className={btnSecondary}
          >
            <GitHubIcon className="h-4 w-4" /> {r.label[lang]}
          </ExternalLink>
        ))}
      </div>
      {p.demoNote && <p className="mt-2 text-xs text-(--muted)">{p.demoNote[lang]}</p>}
    </div>
  );
}

function FeaturedProject({ p }: { p: Project }) {
  const { t, lang } = useLang();
  return (
    <article className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
      {p.screenshot && (
        <figure>
          <a
            href={p.demo || p.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="block overflow-hidden rounded-xl border border-white/10 transition hover:border-white/30"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.screenshot}
              alt=""
              width={800}
              height={500}
              loading="lazy"
              className="aspect-16/10 w-full object-cover object-top"
            />
          </a>
          <figcaption className="mt-2 text-xs text-(--muted)">{t.demoCaption}</figcaption>
        </figure>
      )}
      <div className="min-w-0">
        <p className="font-mono text-xs uppercase tracking-wider text-(--accent)">
          {p.category[lang]}
        </p>
        <h3 className="mt-1 text-2xl font-bold tracking-tight text-white">{p.title}</h3>
        <p className="mt-2 leading-relaxed text-(--muted)">{p.description[lang]}</p>
        {p.highlights && (
          <ul className="mt-3 space-y-1.5">
            {p.highlights[lang].map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-white/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
          {p.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-xs text-(--muted)"
            >
              {tag}
            </li>
          ))}
        </ul>
        <ProjectActions p={p} />
      </div>
    </article>
  );
}

export function Projects() {
  const { t, lang } = useLang();
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="proyectos" className="pb-14 pt-8 sm:py-20">
      <SectionTitle index="01" title={t.featuredProjects} />
      <div className="space-y-16 sm:space-y-20">
        {featured.map((p) => (
          <FeaturedProject key={p.title} p={p} />
        ))}
      </div>

      <div className="mt-14">
        <button
          type="button"
          aria-expanded={showAll}
          aria-controls="mas-proyectos"
          onClick={() => setShowAll((v) => !v)}
          className={btnSecondary}
        >
          {showAll ? t.showLess : t.showMore(others.length)}
          <ArrowDown
            className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
        <AnimatePresence initial={false}>
          {showAll && (
            <motion.ul
              id="mas-proyectos"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-6 divide-y divide-white/10 border-y border-white/10"
            >
              {others.map((p) => (
                <li key={p.title} className="py-5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-bold text-white">{p.title}</h3>
                    <span className="font-mono text-xs uppercase tracking-wider text-(--accent)">
                      {p.category[lang]}
                    </span>
                  </div>
                  <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-(--muted)">
                    {p.description[lang]}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-5">
                    {p.demo && (
                      <ExternalLink
                        href={p.demo}
                        label={`${t.tryDemo}: ${p.title}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white hover:text-(--accent)"
                      >
                        {t.tryDemo} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </ExternalLink>
                    )}
                    {p.href && (
                      <ExternalLink
                        href={p.href}
                        label={`${t.viewCode}: ${p.title}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-(--muted) hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" /> {t.viewCode}
                      </ExternalLink>
                    )}
                  </div>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ----------------------------- Formación y certificados ----------------------------- */

export function Education() {
  const { t, lang } = useLang();
  const [viewing, setViewing] = useState<Certificate | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  function open(c: Certificate, el: HTMLElement) {
    triggerRef.current = el;
    setViewing(c);
  }

  function close() {
    setViewing(null);
    triggerRef.current?.focus();
  }

  // Mientras el visor está abierto: Escape cierra, Tab se queda en el botón de cerrar y se bloquea el scroll.
  useEffect(() => {
    if (!viewing) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        e.preventDefault();
        closeRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [viewing]);

  const earned = certificates
    .filter((c) => c.status === "obtenido")
    .sort((a, b) => Number(b.year ?? 0) - Number(a.year ?? 0));

  // Cada entrada: qué estudié → dónde y cuándo → evidencia.
  const row = "relative grid gap-2 pb-10 pl-7 last:pb-0 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8";
  const dot = "absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-(--accent) ring-4 ring-(--bg)";

  return (
    <section id="formacion" className="py-14 sm:py-20">
      <SectionTitle index="02" title={t.sections.formacion} />
      <ol className="border-l border-white/10">
        <li className={row}>
          <span aria-hidden="true" className={dot} />
          <div>
            <h3 className="font-semibold leading-snug text-(--accent)">{t.degree}</h3>
            <p className="mt-1 text-sm text-white">Universidad Nacional de San Martín · Perú</p>
            <p className="mt-0.5 text-sm text-(--muted)">{t.degreeStatus}</p>
          </div>
          <p className="leading-relaxed text-(--muted)">{t.degreeNote}</p>
        </li>

        {earned.map((c, i) => (
          <li key={c.name} id={i === 0 ? "certificados" : undefined} className={`${row} scroll-mt-28`}>
            <span aria-hidden="true" className={dot} />
            <div>
              <h3 className="font-semibold leading-snug text-(--accent)">{c.name}</h3>
              <p className="mt-1 text-sm text-white">{c.issuer}</p>
              {c.period && <p className="mt-0.5 text-sm text-(--muted)">{c.period[lang]}</p>}
            </div>
            <div>
              {c.description && (
                <p className="leading-relaxed text-(--muted)">{c.description[lang]}</p>
              )}
              {c.image && (
                <div className="mt-4 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={(e) => open(c, e.currentTarget)}
                    className={btnSecondary}
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" /> {t.viewCertificate}
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={(e) => open(c, e.currentTarget)}
                    className="hidden overflow-hidden rounded-lg border border-white/10 transition hover:border-white/30 sm:block"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      className="h-14 w-20 object-cover object-top"
                    />
                  </button>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {viewing?.image && (
          <motion.div
            key="certificate-viewer"
            role="dialog"
            aria-modal="true"
            aria-label={viewing.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
            className="fixed inset-0 z-70 flex items-center justify-center bg-black/85 p-4"
          >
            <motion.div
              initial={{ scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-full max-w-4xl"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={t.closeLabel}
                className="absolute -top-12 right-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={viewing.image}
                alt={viewing.name}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
              />
              <p className="mt-3 text-center text-sm text-white/80">
                <span className="font-semibold text-white">{viewing.name}</span>
                <span className="text-white/60"> · {viewing.issuer}</span>
                {viewing.period && (
                  <span className="text-white/60"> · {viewing.period[lang]}</span>
                )}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ------------------------------------ Sobre mí ------------------------------------ */

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/).map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-white">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function About() {
  const { t, lang } = useLang();
  return (
    <section id="sobre-mi" className="py-14 sm:py-20">
      <SectionTitle index="03" title={t.sections["sobre-mi"]} />
      <div className="max-w-[65ch] space-y-4 text-lg leading-relaxed text-(--muted)">
        {about[lang].map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </div>
      <h3 className="mb-3 mt-10 text-sm font-semibold text-white">{t.stackLabel}</h3>
      <TechMarquee items={skills} />
    </section>
  );
}

/* ------------------------------------ Contacto ------------------------------------ */

export function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  const hasDirect = Boolean(profile.email || profile.links.linkedin);
  const rowClass =
    "group flex min-h-16 items-center gap-4 rounded-xl border border-white/10 px-4 py-3 transition hover:border-white/25 hover:bg-white/5";
  const iconBox =
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-white";

  return (
    <section id="contacto" className="pb-10 pt-14 sm:pb-14 sm:pt-20">
      <SectionTitle index="04" title={t.contactTitle} />
      <div className="grid gap-8 rounded-2xl border border-white/10 bg-white/3 p-6 sm:p-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10">
        <div>
          <p className="text-xl font-semibold leading-snug text-white sm:text-2xl">{t.contactHeading}</p>
          <p className="mt-3 leading-relaxed text-(--muted)">
            {hasDirect ? t.contactText : t.contactFallback}
          </p>
          <dl className="mt-6 grid gap-3 text-sm">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-(--muted)">{t.lookingForLabel}</dt>
              <dd className="font-medium text-white">{t.lookingFor}</dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-(--muted)">{t.locationLabel}</dt>
              <dd className="font-medium text-white">{t.location}</dd>
            </div>
          </dl>
        </div>

        <ul className="grid content-start gap-3">
          {profile.email && (
            <li className="flex gap-2">
              <a href={`mailto:${profile.email}`} className={`${rowClass} min-w-0 flex-1`}>
                <span className={iconBox}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-white">{t.sendEmail}</span>
                  <span className="block truncate text-sm text-(--muted)">{profile.email}</span>
                </span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={copied ? t.copied : t.copyEmail}
                title={t.copyEmail}
                className="flex w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 text-(--muted) transition hover:border-white/25 hover:bg-white/5 hover:text-white"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? t.copied : ""}
              </span>
            </li>
          )}
          {profile.links.linkedin && (
            <li>
              <ExternalLink href={profile.links.linkedin} className={rowClass}>
                <span className={iconBox}>
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-white">LinkedIn</span>
                  <span className="block text-sm text-(--muted)">{t.linkedinDesc}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-(--muted) transition group-hover:text-white" aria-hidden="true" />
              </ExternalLink>
            </li>
          )}
          <li>
            <ExternalLink href={profile.links.github} className={rowClass}>
              <span className={iconBox}>
                <GitHubIcon className="h-4 w-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-white">GitHub</span>
                <span className="block text-sm text-(--muted)">
                  @{profile.links.github.split("/").pop()} · {t.githubDesc}
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-(--muted) transition group-hover:text-white" aria-hidden="true" />
            </ExternalLink>
          </li>
        </ul>
      </div>

      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-(--muted)">
        <p>
          © 2026 {profile.name}. {t.footer}
        </p>
        <a href="#inicio" className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 transition hover:text-white">
          <ArrowUp className="h-4 w-4" aria-hidden="true" /> {t.backToTop}
        </a>
      </footer>
    </section>
  );
}
