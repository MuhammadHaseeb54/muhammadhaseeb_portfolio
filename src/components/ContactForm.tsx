'use client';

import { useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    text: string;
  }>({ type: 'idle', text: '' });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (loading) return;

    setStatus({ type: 'idle', text: '' });

    if (name.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (subject.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please provide a subject.' });
      return;
    }
    if (message.trim().length < 10) {
      setStatus({ type: 'error', text: 'Please write at least 10 characters in your message.' });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setStatus({
          type: 'error',
          text: data.error || 'Could not send your message. Please try again.',
        });
        return;
      }

      setStatus({
        type: 'success',
        text: data.message || 'Thank you — your message has been sent.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error submitting the form. Please try again or reach out directly via email.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-5 sm:p-8">
      <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
        Send a Message
      </h2>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
        Fill out the form below regarding AI/ML roles, collaborations, or project inquiries.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:focus:border-cyan-400"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="AI/ML Engineering Opportunity, RAG Project, etc."
            className="w-full rounded-xl border border-slate-300/90 bg-white px-4 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:focus:border-cyan-400"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block font-mono text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share details about your role, project, or question..."
            className="w-full rounded-xl border border-slate-300/90 bg-white px-4 py-3 text-base text-slate-950 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:text-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-white dark:focus:border-cyan-400"
          />
        </div>

        {status.type !== 'idle' && (
          <div
            role="status"
            className={
              status.type === 'success'
                ? 'flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-800 dark:text-emerald-300'
                : 'flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-800 dark:text-red-300'
            }
          >
            {status.type === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <Button type="submit" disabled={loading} size="lg" className="w-full sm:w-auto">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}
