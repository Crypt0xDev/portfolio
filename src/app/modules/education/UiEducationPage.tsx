'use client';

import { Eye } from 'lucide-react';
import { UiSectionTitle } from '@/components/UiSectionTitle';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { useLang } from '@/lib/i18n';
import { serviceEducationCertificateList } from './services';
import { UiEducationCertificateView } from './ui/UiEducationCertificateView';

const earned = serviceEducationCertificateList('obtenido');

const row = 'reveal relative grid gap-2 pb-10 pl-7 last:pb-0 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-8 xl:grid-cols-[20rem_minmax(0,1fr)] xl:gap-12';
const dot = 'absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-(--brand) ring-4 ring-(--bg)';

export function UiEducationPage() {
  const { t, lang } = useLang();

  return (
    <section id="formacion" aria-labelledby="formacion-titulo" className="section-grid py-14 sm:py-20 xl:py-28">
      <UiSectionTitle id="formacion-titulo" index="03" title={t.sections.formacion} />
      <ol className="border-l border-white/10">
        <li className={row}>
          <span aria-hidden="true" className={dot} />
          <div>
            <h3 className="font-semibold leading-snug text-(--brand)">{t.degree}</h3>
            <p className="mt-1 text-sm text-white">Universidad Nacional de San Martín · Perú</p>
            <p className="mt-0.5 text-sm text-(--text-muted)">{t.degreeStatus}</p>
          </div>
          <p className="max-w-[70ch] leading-relaxed text-(--text-muted)">{t.degreeNote}</p>
        </li>

        {earned.map((c, i) => (
          <li key={c.name} id={i === 0 ? 'certificados' : undefined} className={`${row} scroll-mt-28`}>
            <span aria-hidden="true" className={dot} />
            <div>
              <h3 className="font-semibold leading-snug text-(--brand)">{c.name}</h3>
              <p className="mt-1 text-sm text-white">{c.issuer}</p>
              {c.period && <p className="mt-0.5 text-sm text-(--text-muted)">{c.period[lang]}</p>}
            </div>
            <div>
              {c.description && <p className="max-w-[70ch] leading-relaxed text-(--text-muted)">{c.description[lang]}</p>}
              {c.image && (
                <Dialog>
                  <div className="mt-4 flex items-center gap-4">
                    <DialogTrigger render={<Button variant="line" size="pill" />}>
                      <Eye aria-hidden="true" /> {t.viewCertificate}
                    </DialogTrigger>
                    <DialogTrigger
                      tabIndex={-1}
                      aria-hidden="true"
                      className="hidden overflow-hidden rounded-lg border border-white/10 transition hover:border-white/30 sm:block"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={c.thumb ?? c.image}
                        alt=""
                        width={80}
                        height={56}
                        loading="lazy"
                        className="h-14 w-20 object-cover object-top"
                      />
                    </DialogTrigger>
                  </div>
                  <UiEducationCertificateView certificate={c} />
                </Dialog>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
