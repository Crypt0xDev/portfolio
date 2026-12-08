'use client';

import { ArrowDown } from 'lucide-react';
import { UiSectionTitle } from '@/components/UiSectionTitle';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useLang } from '@/lib/i18n';
import { serviceProjectList } from './services';
import { UiProjectFeatured } from './ui/UiProjectFeatured';
import { UiProjectListItem } from './ui/UiProjectListItem';

const featured = serviceProjectList({ featured: true });
const others = serviceProjectList({ featured: false });

export function UiProjectPage() {
  const { t } = useLang();

  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo" className="section-grid pb-14 pt-8 sm:py-20 xl:py-28">
      <UiSectionTitle id="proyectos-titulo" index="01" title={t.featuredProjects} />
      <div className="space-y-20 sm:space-y-28">
        {featured.map((p, i) => (
          <UiProjectFeatured key={p.title} project={p} index={i} />
        ))}
      </div>

      <Collapsible className="reveal group/more mt-14">
        <CollapsibleTrigger render={<Button variant="line" size="pill" />}>
          <span className="group-data-[open]/more:hidden">{t.showMore(others.length)}</span>
          <span className="hidden group-data-[open]/more:inline">{t.showLess}</span>
          <ArrowDown className="transition-transform group-data-[open]/more:rotate-180" aria-hidden="true" />
        </CollapsibleTrigger>
        <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-out data-[starting-style]:h-0 data-[starting-style]:opacity-0 data-[ending-style]:h-0 data-[ending-style]:opacity-0">
          <ul className="mt-6 grid gap-x-10 border-b border-white/10 md:grid-cols-2 2xl:grid-cols-3">
            {others.map((p) => (
              <UiProjectListItem key={p.title} project={p} />
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </section>
  );
}
