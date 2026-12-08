'use client';

import { ArrowUpRight } from 'lucide-react';
import { UiGitHubIcon } from '@/components/UiBrandIcons';
import { UiExternalLink } from '@/components/UiExternalLink';
import { useLang } from '@/lib/i18n';
import type { TypeProject } from '../type';

export function UiProjectListItem({ project }: { project: TypeProject }) {
  const { t, lang } = useLang();

  return (
    <li className="border-t border-white/10 py-5">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <span className="font-mono text-xs uppercase tracking-wider text-(--brand)">
          {project.category[lang]}
        </span>
      </div>
      <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-(--text-muted)">
        {project.description[lang]}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-5">
        {project.demo && (
          <UiExternalLink
            href={project.demo}
            label={`${t.tryDemo}: ${project.title}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-white hover:text-(--brand)"
          >
            <span className="link-underline">{t.tryDemo}</span> <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </UiExternalLink>
        )}
        {project.href && (
          <UiExternalLink
            href={project.href}
            label={`${t.viewCode}: ${project.title}`}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-(--text-muted) hover:text-white"
          >
            <UiGitHubIcon className="h-3.5 w-3.5" /> <span className="link-underline">{t.viewCode}</span>
          </UiExternalLink>
        )}
      </div>
    </li>
  );
}
