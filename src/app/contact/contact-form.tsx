'use client';

import { useActionState, useEffect, useRef } from 'react';
import { submitContactForm, type ContactFormState } from './actions';

const initialState: ContactFormState = {
  success: false,
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  // Load Cloudflare Turnstile script
  useEffect(() => {
    if (!siteKey) return;

    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, [siteKey]);

  // Reset form on success
  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
      // Reset Turnstile widget
      if (typeof window !== 'undefined') {
        const win = window as unknown as { turnstile?: { reset: () => void } };
        if (win.turnstile) {
          win.turnstile.reset();
        }
      }
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-6 mb-12">
      {/* Success Message */}
      {state.success && state.message && (
        <div className="p-4 bg-[var(--color-button)]/10 border border-[var(--color-button)]/30 rounded-lg">
          <p className="text-sm text-[var(--color-button)]">{state.message}</p>
        </div>
      )}

      {/* Error Message */}
      {state.error && (
        <div className="p-4 bg-[var(--color-link-hover)]/10 border border-[var(--color-link-hover)]/30 rounded-lg">
          <p className="text-sm text-[var(--color-link-hover)]">{state.error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text)] mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            disabled={isPending}
            className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:ring-2 focus:ring-[var(--color-button)] focus:border-transparent transition-colors disabled:opacity-50"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text)] mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            disabled={isPending}
            className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:ring-2 focus:ring-[var(--color-button)] focus:border-transparent transition-colors disabled:opacity-50"
            placeholder="you@example.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-[var(--color-text)] mb-2">
          Subject
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          disabled={isPending}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:ring-2 focus:ring-[var(--color-button)] focus:border-transparent transition-colors disabled:opacity-50"
          placeholder="What's this about?"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[var(--color-text)] mb-2">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          disabled={isPending}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:ring-2 focus:ring-[var(--color-button)] focus:border-transparent transition-colors resize-none disabled:opacity-50"
          placeholder="Your message..."
        />
      </div>

      {/* Cloudflare Turnstile Widget */}
      {siteKey && (
        <div
          ref={turnstileRef}
          className="cf-turnstile"
          data-sitekey={siteKey}
          data-theme="auto"
        />
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full px-6 py-3 bg-[var(--color-button)] hover:bg-[var(--color-link-hover)] disabled:opacity-50 text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  );
}
