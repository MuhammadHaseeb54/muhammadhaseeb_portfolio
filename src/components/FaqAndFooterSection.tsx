'use client';

import { useEffect, useState } from 'react';
import { FAQS, PROFILE } from '@/data/portfolio';
import { WireframeGlobe } from './HeroSection';

interface FaqAndFooterSectionProps {
  contactOpen: boolean;
  onOpenContact: () => void;
  onCloseContact: () => void;
}

const INQUIRY_TYPES = ['Full-Time AI Role', 'Freelance AI Build', 'Collaboration'] as const;

export function FaqAndFooterSection({
  contactOpen,
  onOpenContact,
  onCloseContact,
}: FaqAndFooterSectionProps) {
  const [openFaq, setOpenFaq] = useState<string>('1');
  const [copied, setCopied] = useState(false);
  const [inquiryType, setInquiryType] = useState<string>(INQUIRY_TYPES[0]);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [projectMsg, setProjectMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'idle' | 'success' | 'error';
    text: string;
  }>({ type: 'idle', text: '' });

  useEffect(() => {
    if (!contactOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseContact();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [contactOpen, onCloseContact]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setSubmitState({ type: 'idle', text: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          inquiryType,
          message: projectMsg,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };

      if (!res.ok || !data.ok) {
        setSubmitState({
          type: 'error',
          text: data.error || 'Please double-check your fields and try again.',
        });
        return;
      }

      setSubmitState({
        type: 'success',
        text: data.message || 'Message received! Expect a reply within 24 hours.',
      });
      setSenderName('');
      setSenderEmail('');
      setProjectMsg('');
    } catch {
      setSubmitState({
        type: 'error',
        text: 'Network error sending form. You can copy my email or use the direct email link below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${inquiryType}] Inquiry for Muhammad Haseeb`
  )}`;

  return (
    <>
      {/* FAQ ACCORDION */}
      <section id="faq" className="faq-section" aria-label="Frequently Asked Questions">
        <div className="container">
          <div className="section-header-bar" data-reveal="true">
            <span className="section-slashes" aria-hidden="true">//</span>
            <h2 className="section-kicker">FAQ</h2>
            <span className="section-slashes" aria-hidden="true">//</span>
          </div>

          <div className="faq-list" data-reveal="true">
            {FAQS.map((item) => {
              const isOpen = openFaq === item.number;
              return (
                <div key={item.number} className={`faq-item ${isOpen ? 'open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? '' : item.number)}
                  >
                    <span className="faq-num">{item.number}</span>
                    <span className="faq-question">{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </button>

                  <div className="faq-answer-grid">
                    <div className="faq-answer-inner">
                      <p className="faq-answer-text">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="faq-foot-note" data-reveal="true">
            Can&apos;t find the answer for your question?{' '}
            <button type="button" onClick={onOpenContact}>
              Contact me
            </button>
          </p>
        </div>
      </section>

      {/* FOOTER CTA + RISING SUNSET ORB GLOW */}
      <footer id="contact" className="footer-cta-section" aria-label="Collaborate and Footer">
        <div className="container">
          <div className="footer-cta-content" data-reveal="true">
            <WireframeGlobe />
            <h2 className="footer-cta-title">
              READY TO
              <br />
              COLLABORATE?
            </h2>
            <p className="footer-cta-sub">
              Hiring an AI / ML Engineer or planning a full-stack AI product?
              <br />
              Let&apos;s build something extraordinary together.
            </p>
            <button type="button" className="pill-btn" onClick={onOpenContact}>
              <span>CONTACT NOW</span>
            </button>
          </div>

          {/* Iconic Rising Sunset Orb Stage */}
          <div className="sunset-orb-stage">
            <div className="sunset-orb-glow" aria-hidden="true" />
            <div className="sunset-orb-reflection" aria-hidden="true" />

            <div className="footer-bottom-bar">
              <span>©2026 {PROFILE.fullName.toUpperCase()}</span>

              <div className="footer-social-links">
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  GH
                </a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  IN
                </a>
                <a href={`mailto:${PROFILE.email}`}>EM</a>
                <a href={PROFILE.cvUrl} target="_blank" rel="noopener noreferrer">
                  CV
                </a>
              </div>

              <button
                type="button"
                className="back-to-top-btn"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                BACK TO TOP
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* UPGRADED LIVE API CONTACT MODAL */}
      {contactOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Contact Muhammad Haseeb"
          onClick={onCloseContact}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close contact dialog"
              onClick={onCloseContact}
            >
              ×
            </button>

            <div
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '10px',
                letterSpacing: '0.12em',
                color: '#4ade80',
                marginBottom: '8px',
              }}
            >
              ● AVAILABLE FOR FULL-TIME ROLES &amp; AI BUILDS
            </div>

            <h3
              style={{
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: 'clamp(24px, 3vw, 34px)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                textTransform: 'uppercase',
              }}
            >
              LET&apos;S BUILD TOGETHER
            </h3>

            <p style={{ fontSize: '13px', color: '#8a8a8a', marginTop: '6px' }}>
              Direct email:{' '}
              <button
                type="button"
                onClick={handleCopyEmail}
                style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                {PROFILE.email}
              </button>{' '}
              {copied && <span style={{ color: '#4ade80', marginLeft: '6px' }}>Copied!</span>}
            </p>

            {/* Inquiry Type Selector */}
            <div className="inquiry-pill-row" role="group" aria-label="Inquiry type">
              {INQUIRY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`inquiry-pill ${inquiryType === type ? 'active' : ''}`}
                  onClick={() => setInquiryType(type)}
                >
                  {type}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}
            >
              <input
                type="text"
                required
                placeholder="Your name"
                className="contact-input"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
              />
              <input
                type="email"
                required
                placeholder="Your email"
                className="contact-input"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
              />
              <textarea
                rows={4}
                required
                minLength={10}
                placeholder="Tell me about the AI / ML role, RAG project, or timeline..."
                className="contact-textarea"
                value={projectMsg}
                onChange={(e) => setProjectMsg(e.target.value)}
              />

              {submitState.type !== 'idle' && (
                <div className={`contact-status contact-status--${submitState.type}`} role="status">
                  {submitState.text}
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px', marginTop: '4px', flexWrap: 'wrap' }}>
                <button
                  type="submit"
                  disabled={submitting}
                  className="pill-btn"
                  style={{ borderColor: '#ff4d1a', background: 'rgba(255,77,26,0.16)' }}
                >
                  <span>{submitting ? 'SENDING...' : 'SEND MESSAGE ↗'}</span>
                </button>
                <button type="button" className="pill-btn" onClick={handleCopyEmail}>
                  <span>{copied ? 'EMAIL COPIED ✓' : 'COPY EMAIL'}</span>
                </button>
                <a href={mailtoHref} className="pill-btn">
                  <span>MAIL APP</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
