'use client';

import { ArrowUpRight } from 'lucide-react';
import { UiGitHubIcon } from '@/components/UiBrandIcons';
import { UiExternalLink } from '@/components/UiExternalLink';
import { useLang } from '@/lib/i18n';
import { buttonVariants } from '@/components/ui/button';
import type { TypeProject } from '../type';

export function UiProjectActions({ project }: { project: TypeProject }) {
  const { t, lang } = useLang();
  const codeLabel = project.related ? t.viewFrontend : t.viewCode;

  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {project.demo && (
          <UiExternalLink
            href={project.demo}
            label={`${t.tryDemo}: ${project.title}`}
            className={buttonVariants({ size: 'pill' })}
          >
            {t.tryDemo} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </UiExternalLink>
        )}
        {project.href && (
          <UiExternalLink
            href={project.href}
            label={`${codeLabel}: ${project.title}`}
            className={buttonVariants({ variant: 'line', size: 'pill' })}
          >
            <UiGitHubIcon className="h-4 w-4" /> {codeLabel}
          </UiExternalLink>
        )}
        {project.related?.map((r) => (
          <UiExternalLink
            key={r.href}
            href={r.href}
            label={`${r.label[lang]}: ${project.title}`}
            className={buttonVariants({ variant: 'line', size: 'pill' })}
          >
            <UiGitHubIcon className="h-4 w-4" /> {r.label[lang]}
          </UiExternalLink>
        ))}
      </div>
      {project.demoNote && <p className="mt-2 text-xs text-(--text-muted)">{project.demoNote[lang]}</p>}
    </div>
  );
}
