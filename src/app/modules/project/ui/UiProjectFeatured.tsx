'use client';

import { Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import type { TypeProject } from '../type';
import { UiProjectActions } from './UiProjectActions';

function hostOf(url: string) {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

export function UiProjectFeatured({ project, index }: { project: TypeProject; index: number }) {
  const { t, lang } = useLang();
  const flipped = index % 2 === 1;
  const url = project.demo || project.href || '';
  const number = String(index + 1).padStart(2, '0');

  return (
    <article
      className={cn(
        'grid items-center gap-6 md:grid-cols-2 md:gap-10 2xl:gap-16',
        flipped ? '2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]' : '2xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]'
      )}
    >
      {project.screenshot && (
        <figure className={cn('reveal-media', flipped && 'md:order-last')}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={-1}
            aria-hidden="true"
            className="group relative block [perspective:1200px]"
          >
            <span
              className={cn(
                'absolute -inset-5 -z-10 rounded-3xl bg-linear-to-br opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40',
                project.accent
              )}
            />
            <span
              className={cn(
                'block overflow-hidden rounded-xl border border-white/10 bg-(--surface-2) shadow-2xl shadow-black/30 transition-transform duration-500 ease-out group-hover:-translate-y-1',
                flipped
                  ? 'group-hover:[transform:rotateX(2deg)_rotateY(3deg)]'
                  : 'group-hover:[transform:rotateX(2deg)_rotateY(-3deg)]'
              )}
            >
              <span className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="size-2.5 rounded-full bg-white/15" />
                <span className="mx-auto max-w-[70%] truncate rounded-md bg-white/5 px-3 py-0.5 font-mono text-[11px] text-(--text-muted)">
                  {hostOf(url)}
                </span>
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.screenshot}
                alt=""
                width={800}
                height={500}
                loading="lazy"
                className="aspect-16/10 w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </span>
          </a>
          <figcaption className="mt-3 text-xs text-(--text-muted)">{t.demoCaption}</figcaption>
        </figure>
      )}

      <div className="reveal min-w-0">
        <div className="flex items-end gap-3">
          <span
            aria-hidden="true"
            className={cn(
              'bg-linear-to-br bg-clip-text pr-1 font-display text-6xl italic leading-none text-transparent',
              project.accent
            )}
          >
            {number}
          </span>
          <p className="pb-1.5 font-mono text-xs uppercase tracking-wider text-(--brand)">
            {project.category[lang]}
          </p>
        </div>
        <h3 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">{project.title}</h3>
        <p className="mt-3 leading-relaxed text-(--text-muted)">{project.description[lang]}</p>
        {project.highlights && (
          <ul className="mt-4 space-y-1.5">
            {project.highlights[lang].map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-white/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t.tagsLabel}>
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              render={<li />}
              className="h-auto rounded-md px-2 py-0.5 font-mono text-(--text-muted)"
            >
              {tag}
            </Badge>
          ))}
        </ul>
        <UiProjectActions project={project} />
      </div>
    </article>
  );
}
