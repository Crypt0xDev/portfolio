'use client';

import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, FORMSPREE_URL } from '@/config/constants';

export type ContactFormStatus = 'idle' | 'sending' | 'success' | 'error';
export type ContactFormField = 'name' | 'email' | 'message';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: FormData) {
  const errors: Partial<Record<ContactFormField, true>> = {};
  if (!String(data.get('name') ?? '').trim()) errors.name = true;
  if (!EMAIL_RE.test(String(data.get('email') ?? '').trim())) errors.email = true;
  if (String(data.get('message') ?? '').trim().length < 10) errors.message = true;
  return errors;
}

/** Envía a Formspree si está configurado; si no, abre la app de correo con el mensaje listo. */
export function useContactForm() {
  const [status, setStatus] = useState<ContactFormStatus>('idle');
  const [errors, setErrors] = useState<Partial<Record<ContactFormField, true>>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (String(data.get('_gotcha') ?? '')) return;

    const found = validate(data);
    setErrors(found);
    const first = (['name', 'email', 'message'] as const).find((f) => found[f]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (!FORMSPREE_URL) {
      const subject = String(data.get('subject') || 'Contacto desde el portafolio');
      const body = `${data.get('message')}\n\n— ${data.get('name')} (${data.get('email')})`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const clearError = (field: ContactFormField) =>
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));

  return { status, errors, onSubmit, clearError, usesMailto: !FORMSPREE_URL, enabled: Boolean(FORMSPREE_URL || CONTACT_EMAIL) };
}
