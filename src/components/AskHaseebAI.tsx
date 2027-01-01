'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Bot, Loader2, Send, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  citations?: string[];
  meta?: string;
  isError?: boolean;
}

const SUGGESTED_PROMPTS = [
  'Tell me about Shopora AI & ResuMind AI',
  'What is Haseeb’s experience?',
  'List his education and certifications',
  'What technologies does he use?',
];

export function AskHaseebAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hello! I’m the HASEEB.AI Portfolio Assistant, grounded on Muhammad Haseeb’s projects, experience, education, and skills. Ask me anything or pick a prompt below.',
      citations: ['Profile'],
      meta: 'Ready · /api/chat',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const askQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        role: 'user',
        text: question,
      },
    ]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        answer?: string;
        citations?: string[];
        engine?: string;
        latencyMs?: number;
        error?: string;
      };

      if (!res.ok || !data.ok || !data.answer) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text: data.error || 'I could not retrieve an answer right now. Please try again.',
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.answer as string,
          citations: data.citations,
          meta:
            data.engine && typeof data.latencyMs === 'number'
              ? `${data.latencyMs}ms · ${data.engine}`
              : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `net-${Date.now()}`,
          role: 'assistant',
          text: 'Network error connecting to /api/chat. Please check your connection and try again.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Assistant Trigger */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Ask Haseeb AI assistant' : 'Open Ask Haseeb AI assistant'}
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-blue-500/35 bg-white/92 px-3.5 py-2.5 text-xs font-semibold text-slate-900 shadow-xl shadow-blue-500/15 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 sm:bottom-5 sm:right-5 sm:gap-2.5 sm:px-4 sm:py-3 dark:border-cyan-400/35 dark:bg-[#0c1222]/95 dark:text-white dark:shadow-black/50"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
        </span>
        <Sparkles className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
        <span className="font-mono tracking-tight">{open ? 'Close AI' : 'Ask Haseeb AI'}</span>
      </button>

      {/* Modern Aurora Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="Ask Haseeb AI Assistant"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-3 bottom-[4.5rem] z-50 flex max-h-[min(74dvh,550px)] flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl shadow-slate-900/15 backdrop-blur-2xl sm:inset-x-auto sm:bottom-20 sm:right-5 sm:w-[410px] dark:border-slate-700/80 dark:bg-[#0b1120]/95 dark:shadow-black/60"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-gradient-to-r from-violet-500/10 via-blue-500/10 to-cyan-500/10 px-4 py-3.5 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 text-white">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                    Ask Haseeb AI
                  </p>
                  <p className="font-mono text-[10px] text-blue-700 dark:text-cyan-400">
                    Portfolio RAG Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat window"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed',
                    msg.role === 'user'
                      ? 'ml-auto bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white'
                      : msg.isError
                      ? 'mr-auto border border-red-300/70 bg-red-50 text-red-800 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200'
                      : 'mr-auto border border-slate-200/80 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200'
                  )}
                >
                  {msg.isError && (
                    <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase">
                      <AlertCircle className="h-3 w-3" aria-hidden="true" />
                      <span>Error</span>
                    </div>
                  )}
                  <p>{msg.text}</p>

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {msg.citations.map((src) => (
                        <span
                          key={src}
                          className="rounded-full bg-blue-500/10 px-2 py-0.5 font-mono text-[9.5px] text-blue-700 dark:bg-cyan-500/15 dark:text-cyan-300"
                        >
                          {src}
                        </span>
                      ))}
                    </div>
                  )}

                  {msg.meta && (
                    <p className="mt-1.5 font-mono text-[9.5px] text-slate-500 dark:text-slate-400">
                      {msg.meta}
                    </p>
                  )}
                </div>
              ))}

              {loading && (
                <div className="mr-auto inline-flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600 dark:text-cyan-400" />
                  <span className="font-mono text-[11px]">Retrieving portfolio context...</span>
                </div>
              )}
            </div>

            {/* Quick Prompts */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200/70 px-3.5 py-2.5 dark:border-slate-800">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={loading}
                  onClick={() => askQuestion(prompt)}
                  className="rounded-full border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-600 transition-colors hover:border-blue-500/40 hover:text-slate-950 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                askQuestion(input);
              }}
              className="flex items-center gap-2 border-t border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-950/70"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, RAG, experience..."
                aria-label="Ask a question about Muhammad Haseeb"
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none sm:text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white transition-opacity hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
