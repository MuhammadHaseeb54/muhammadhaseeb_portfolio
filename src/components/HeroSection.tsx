'use client';

import { PROFILE, PROJECTS } from '@/data/portfolio';

export function WireframeGlobe({ className = 'wireframe-globe' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <ellipse cx="24" cy="24" rx="10" ry="20" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <ellipse cx="24" cy="24" rx="20" ry="9" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      <line x1="4" y1="24" x2="44" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <line x1="24" y1="4" x2="24" y2="44" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <path
        d="M24 14L26.2 21.8L34 24L26.2 26.2L24 34L21.8 26.2L14 24L21.8 21.8L24 14Z"
        fill="currentColor"
      />
    </svg>
  );
}

const SHOWCASE_CARDS_TOP = [
  {
    badge: 'FULL-STACK AI',
    title: 'AI RESUME INTELLIGENCE',
    meta: '94% ATS Semantic Match',
    bg: 'linear-gradient(135deg, #1b243b 0%, #0d111a 62%, rgba(59,130,246,0.28) 100%)',
  },
  {
    badge: 'CONVERSATIONAL AI',
    title: 'AI SALES ASSISTANT',
    meta: 'OpenAI + FastAPI Agent',
    bg: 'linear-gradient(135deg, #2e1610 0%, #10131c 65%, rgba(255,77,26,0.3) 100%)',
  },
  {
    badge: 'RAG PIPELINE',
    title: 'RAG E-COMMERCE',
    meta: 'FAISS + LangChain Search',
    bg: 'linear-gradient(135deg, #142235 0%, #0d111a 65%, rgba(96,165,250,0.24) 100%)',
  },
  {
    badge: 'PRODUCTION ML',
    title: '40% FASTER INFERENCE',
    meta: '10× Concurrent API Scale',
    bg: 'linear-gradient(135deg, #281814 0%, #0e121b 65%, rgba(255,140,55,0.26) 100%)',
  },
];

const SHOWCASE_CARDS_BOTTOM = [
  {
    badge: 'ENTERPRISE SUITE',
    title: 'ERP MANAGEMENT',
    meta: 'Next.js + NestJS + Postgres',
    bg: 'linear-gradient(135deg, #182034 0%, #0d111a 70%, rgba(243,239,231,0.15) 100%)',
  },
  {
    badge: 'TRANSFORMERS NLP',
    title: 'PAPER SUMMARIZER',
    meta: 'HuggingFace Insight AI',
    bg: 'linear-gradient(135deg, #291815 0%, #10131c 65%, rgba(255,77,26,0.24) 100%)',
  },
  {
    badge: 'EXPLAINABLE AI',
    title: 'NEWS SENTIMENT AI',
    meta: 'Live Classifier + GenAI',
    bg: 'linear-gradient(135deg, #102438 0%, #0c1018 65%, rgba(56,189,248,0.26) 100%)',
  },
  {
    badge: 'LLM ENGINEERING',
    title: `${PROJECTS.length}+ LIVE AI SYSTEMS`,
    meta: 'Python · FastAPI · React',
    bg: 'linear-gradient(135deg, #1b2236 0%, #0d111a 65%, rgba(59,130,246,0.28) 100%)',
  },
];

export function HeroSection() {
  return (
    <section id="hero" className="hero-section" aria-label="Hero">
      <div className="container">
        <div className="hero-top-grid">
          <h1 className="hero-mega-title">
            <span className="hero-mega-line">
              <span>{PROFILE.brand}</span>
            </span>
            <span className="hero-mega-line">
              <span className="hero-dot-accent">{PROFILE.brandSuffix}</span>
            </span>
          </h1>

          <div className="hero-right-col">
            <WireframeGlobe />
            <div className="hero-role-heading">{PROFILE.role}</div>
            <p className="hero-bio">{PROFILE.heroBio}</p>
          </div>
        </div>
      </div>

      {/* Rotating Stamp Badge + Tilted 3D Perspective Gallery Strip (Video 00:00 - 00:02) */}
      <div className="hero-showcase-wrapper">
        <a
          href="#works"
          className="verified-stamp"
          aria-label="Scroll to Featured AI Works"
          title="Explore Featured AI Works"
        >
          <svg className="stamp-ring-svg" viewBox="0 0 180 180" aria-hidden="true">
            <defs>
              <path
                id="stampCirclePath"
                d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
              />
            </defs>
            <text
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="800"
              letterSpacing="4.1"
              style={{ textTransform: 'uppercase' }}
            >
              <textPath href="#stampCirclePath" startOffset="0%">
                VERIFIED ✦ AI ENGINEER ✦ PRODUCTION ML ✦
              </textPath>
            </text>
          </svg>
          <span className="stamp-center-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M6 19L12.5 8L15.5 14L22 9L15.5 20L12.5 14L6 19Z"
                fill="currentColor"
              />
            </svg>
          </span>
        </a>

        <div className="tilted-gallery-stage" aria-hidden="true">
          <div className="tilted-gallery-plane">
            <div className="tilted-row tilted-row--left">
              {[...SHOWCASE_CARDS_TOP, ...SHOWCASE_CARDS_TOP].map((card, i) => (
                <div
                  key={`top-${i}`}
                  className="tilted-card"
                  style={{ background: card.bg }}
                >
                  <span className="tilted-card-badge">{card.badge}</span>
                  <div>
                    <div className="tilted-card-title">{card.title}</div>
                    <div className="tilted-card-meta">
                      <span>{card.meta}</span>
                      <span>↗</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="tilted-row tilted-row--right">
              {[...SHOWCASE_CARDS_BOTTOM, ...SHOWCASE_CARDS_BOTTOM].map((card, i) => (
                <div
                  key={`bot-${i}`}
                  className="tilted-card"
                  style={{ background: card.bg }}
                >
                  <span className="tilted-card-badge">{card.badge}</span>
                  <div>
                    <div className="tilted-card-title">{card.title}</div>
                    <div className="tilted-card-meta">
                      <span>{card.meta}</span>
                      <span>↗</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Availability Status Strip (Video 00:02 - 00:03) */}
      <div className="container">
        <div className="availability-bar">
          <div className="avail-item">
            <span className="avail-dot" />
            <span>AVAILABLE FOR NEW PROJECT</span>
          </div>
          <div className="avail-item">
            <span className="avail-dot" style={{ animationDelay: '0.7s' }} />
            <span>RESULT ON TIME DELIVERY</span>
          </div>
          <div className="avail-item">
            <span className="avail-dot" style={{ animationDelay: '1.4s' }} />
            <span>NDA AGREEMENT READY</span>
          </div>
        </div>
      </div>
    </section>
  );
}
