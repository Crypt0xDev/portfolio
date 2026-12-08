'use client';

import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { useLang } from '@/lib/i18n';
import type { TypeEducationCertificate } from '../type';

export function UiEducationCertificateView({ certificate }: { certificate: TypeEducationCertificate }) {
  const { t, lang } = useLang();

  return (
    <DialogContent
      showCloseButton={false}
      overlayClassName="bg-black/85 supports-backdrop-filter:backdrop-blur-none"
      className="max-h-[calc(100%-2rem)] gap-3 bg-transparent p-0 ring-0 sm:max-w-4xl"
    >
      <div className="relative justify-self-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={certificate.image}
          alt={certificate.name}
          className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
        />
        {/* Dentro de la imagen para que nunca quede fuera de la pantalla. */}
        <DialogClose
          render={
            <Button
              variant="line"
              size="icon-lg"
              className="absolute right-2 top-2 size-11 rounded-full border-white/40 bg-black/70 text-white backdrop-blur-sm hover:border-white/70 hover:bg-black/85"
            />
          }
        >
          <X className="size-5" aria-hidden="true" />
          <span className="sr-only">{t.closeLabel}</span>
        </DialogClose>
      </div>
      <div className="text-center text-sm">
        <DialogTitle className="inline font-semibold text-white">{certificate.name}</DialogTitle>
        <DialogDescription className="inline text-white/60">
          {' · '}
          {certificate.issuer}
          {certificate.period && ` · ${certificate.period[lang]}`}
        </DialogDescription>
      </div>
    </DialogContent>
  );
}
