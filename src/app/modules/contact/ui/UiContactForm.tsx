'use client';

import { useId, type ReactNode } from 'react';
import { CheckCircle2, Loader2, Send, TriangleAlert } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';
import { useContactForm, type ContactFormField } from '../hooks';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-(--surface)/80 px-4 py-3 text-white placeholder:text-(--text-muted)/70 transition outline-none focus:border-(--brand) focus:ring-3 focus:ring-(--brand)/25 aria-invalid:border-rose-400/70';

function Field({
  id,
  label,
  required,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  const { t } = useLang();
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-2 text-sm font-medium text-white">
        {label}
        {required && <span className="font-mono text-[11px] font-normal text-(--text-muted)">{t.contact.form.required}</span>}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-rose-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function UiContactForm() {
  const { t } = useLang();
  const f = t.contact.form;
  const { status, errors, onSubmit, clearError, usesMailto, enabled } = useContactForm();
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const errorProps = (name: ContactFormField) =>
    errors[name] ? { 'aria-invalid': true as const, 'aria-describedby': `${id(name)}-error` } : {};

  if (!enabled) return null;

  return (
    <div className="reveal">
      <h4 className="text-2xl font-semibold tracking-tight text-white">{f.title}</h4>
      <p className="mt-2 text-(--text-muted)">{f.text}</p>

      <form noValidate onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id={id('name')} label={f.name} required error={errors.name && f.errors.name}>
          <input
            id={id('name')}
            name="name"
            autoComplete="name"
            required
            placeholder={f.namePlaceholder}
            onInput={() => clearError('name')}
            className={inputClass}
            {...errorProps('name')}
          />
        </Field>
        <Field id={id('email')} label={f.email} required error={errors.email && f.errors.email}>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={f.emailPlaceholder}
            onInput={() => clearError('email')}
            className={inputClass}
            {...errorProps('email')}
          />
        </Field>
        <Field id={id('subject')} label={f.subject} className="sm:col-span-2">
          <input id={id('subject')} name="subject" placeholder={f.subjectPlaceholder} className={inputClass} />
        </Field>
        <Field
          id={id('message')}
          label={f.message}
          required
          error={errors.message && f.errors.message}
          className="sm:col-span-2"
        >
          <textarea
            id={id('message')}
            name="message"
            required
            rows={5}
            placeholder={f.messagePlaceholder}
            onInput={() => clearError('message')}
            className={cn(inputClass, 'min-h-32 resize-y')}
            {...errorProps('message')}
          />
        </Field>

        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-(--text-muted)">{usesMailto ? f.mailtoNote : ''}</p>
          <button
            type="submit"
            disabled={status === 'sending'}
            className={cn(buttonVariants({ size: 'pill-lg' }), 'group shrink-0 disabled:opacity-70')}
          >
            {status === 'sending' ? (
              <Loader2 className="animate-spin" aria-hidden="true" />
            ) : (
              <Send className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            )}
            {status === 'sending' ? f.sending : f.send}
          </button>
        </div>

        <div aria-live="polite" className="sm:col-span-2 empty:hidden">
          {status === 'success' && (
            <p className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" /> {f.success}
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-center gap-2 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-300">
              <TriangleAlert className="size-4 shrink-0" aria-hidden="true" /> {f.error}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
