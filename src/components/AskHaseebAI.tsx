'use client';

import { useEffect, useRef, useState } from 'react';

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  citations?: string[];
  meta?: string;
}

const SUGGESTED_PROMPTS = [
  'How did Haseeb cut latency by 40%?',
  'Explain his RAG architecture',
  'What is his core tech stack?',
  'Is he open to full-time roles?',
];

export function AskHaseebAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hi! I am a grounded RAG assistant indexed on Muhammad Haseeb’s resume, production ML work, and 6+ AI builds. Ask anything or pick a recruiter prompt below.',
      citations: ['Profile & Summary'],
      meta: 'Ready · Grounded RAG',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  const askQuestion = async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question,
    };

    setMessages((prev) => [...prev, userMsg]);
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

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.ok && data.answer ? data.answer : data.error || 'Could not retrieve answer.',
          citations: data.citations,
          meta: data.engine && data.latencyMs ? `${data.latencyMs}ms · ${data.engine}` : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Network hiccup reaching the RAG endpoint. Please try again.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className={`rag-fab ${open ? 'open' : ''}`}
        aria-label={open ? 'Close Ask Haseeb AI drawer' : 'Open Ask Haseeb AI RAG assistant'}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="rag-fab-dot" aria-hidden="true" />
        <span>{open ? 'CLOSE AI' : 'ASK HASEEB AI'}</span>
      </button>

      {open && (
        <aside className="rag-drawer" aria-label="Ask Haseeb AI RAG Assistant">
          <div className="rag-drawer-head">
            <div>
              <div className="rag-drawer-kicker">LIVE RAG MICRO-DEMO</div>
              <div className="rag-drawer-title">Ask Haseeb&apos;s Resume AI</div>
            </div>
            <button
              type="button"
              className="rag-close-btn"
              aria-label="Close AI assistant"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>

          <div ref={scrollRef} className="rag-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`rag-bubble rag-bubble--${msg.role}`}>
                <p>{msg.text}</p>
                {msg.citations && msg.citations.length > 0 && (
                  <div className="rag-citations">
                    {msg.citations.map((src) => (
                      <span key={src} className="rag-cite-chip">
                        ↗ {src}
                      </span>
                    ))}
                  </div>
                )}
                {msg.meta && <div className="rag-meta-line">{msg.meta}</div>}
              </div>
            ))}

            {loading && (
              <div className="rag-bubble rag-bubble--assistant">
                <span className="rag-typing">Retrieving top-k resume chunks...</span>
              </div>
            )}
          </div>

          <div className="rag-prompts">
            {SUGGESTED_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                className="rag-prompt-chip"
                onClick={() => askQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            className="rag-input-row"
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
          >
            <input
              type="text"
              className="rag-input"
              placeholder="Ask about RAG, FastAPI, experience..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="rag-send-btn" disabled={loading || !input.trim()}>
              ↑
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
