'use client';

import { useRef, useState, type FormEvent } from 'react';
import Script from 'next/script';
import { sendGAEvent } from '@next/third-parties/google';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { EmailLink } from '@/components/email-link';
import { CopyEmailButton } from '@/components/copy-email-button';
import { CONTACT_FIELDS, contactPayload } from '@/lib/contact';
import { TURNSTILE_SITEKEY } from '@/lib/site';

type Status = 'idle' | 'pending' | 'success' | 'error';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: { sitekey: string; size: 'compact' | 'flexible'; callback: (token: string) => void; 'expired-callback'?: () => void; 'error-callback'?: () => void },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const widgetRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | undefined>(undefined);
  const tokenRef = useRef('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  function renderTurnstile() {
    if (!widgetRef.current || !window.turnstile || widgetId.current) return;
    widgetId.current = window.turnstile.render(widgetRef.current, {
      sitekey: TURNSTILE_SITEKEY,
      size: widgetRef.current.getBoundingClientRect().width >= 300 ? 'flexible' : 'compact',
      callback: (token) => { tokenRef.current = token; },
      'expired-callback': () => { tokenRef.current = ''; },
      'error-callback': () => { tokenRef.current = ''; },
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = formRef.current;
    if (!form || status === 'pending') return;
    if (!form.reportValidity()) return;
    if (!tokenRef.current) {
      setErrorMessage('Please complete the verification check, then try again.');
      return;
    }
    const payload = contactPayload(new FormData(form), tokenRef.current);
    setStatus('pending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => ({ ok: false }));
      if (!res.ok || !result.ok) throw new Error('Send failed');
      setSubmittedEmail(payload.email);
      setStatus('success');
      sendGAEvent('event', 'generate_lead');
      form.reset();
    } catch {
      setStatus('error');
      setErrorMessage('Your message was not sent.');
    } finally {
      tokenRef.current = '';
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  }

  return (
    <div className="min-w-0">
      <div role="status" aria-live="polite" aria-atomic="true" className="text-base leading-relaxed">
        {status === 'success' ? `Thanks, we got it. We'll reply by email to ${submittedEmail}.` : errorMessage}
      </div>
      {status !== 'success' && (
        <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderTurnstile} />
          <input type="text" name="hp_trap" defaultValue="keep" data-1p-ignore="" data-lpignore="true" data-bwignore="" data-form-type="other" data-protonpass-ignore="true" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute h-0 w-0 opacity-0" />
          <div className="grid gap-5 sm:grid-cols-2">
            {CONTACT_FIELDS.map((field) => (
              <div key={field.name} className="flex min-w-0 flex-col gap-2">
                <Label htmlFor={field.name}>{field.label} (required)</Label>
                <Input id={field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} required maxLength={field.maxLength} aria-describedby={`${field.name}-note`} className="min-h-11" />
                <p id={`${field.name}-note`} className="text-sm text-muted-foreground">{field.note}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="message">Message (required)</Label>
            <Textarea id="message" name="message" rows={6} required maxLength={4000} aria-describedby="message-note" />
            <p id="message-note" className="text-sm text-muted-foreground">A tool idea, a mistake you spotted, or a question.</p>
          </div>
          <div ref={widgetRef} className="min-w-0 w-full" />
          {status === 'error' && (
            <div role="alert" className="space-y-3 text-sm">
              <p>Something went wrong. Email us at <EmailLink /> instead.</p>
              <CopyEmailButton />
            </div>
          )}
          <Button type="submit" disabled={status === 'pending'} className="min-h-11 self-start px-6">
            {status === 'pending' ? 'Sending…' : 'Send message'}
          </Button>
        </form>
      )}
    </div>
  );
}
