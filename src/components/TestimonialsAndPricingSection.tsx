'use client';

import { useState } from 'react';
import {
  ENGINEERING_PROCESS,
  FREELANCE_TIERS,
  IMPACT_HIGHLIGHTS,
  PROFILE,
} from '@/data/portfolio';

interface TestimonialsAndPricingSectionProps {
  onOpenContact: () => void;
}

export function TestimonialsAndPricingSection({
  onOpenContact,
}: TestimonialsAndPricingSectionProps) {
  const [mode, setMode] = useState<'process' | 'freelance'>('process');

  return (
    <>
      {/* VERIFIED IMPACT & PRODUCTION PROOF — STICKY ROTATING ORANGE EMBLEM */}
      <section id="impact" className="testimonials-section" aria-label="Verified Engineering Impact">
        <div className="container">
          <div className="section-header-bar" data-reveal="true">
            <span className="section-slashes" aria-hidden="true">//</span>
            <h2 className="section-kicker">VERIFIED IMPACT</h2>
            <span className="section-slashes" aria-hidden="true">//</span>
          </div>

          <p className="section-subcopy" data-reveal="true">
            Real production metrics, shipped systems, and verifiable engineering outcomes across
            industry teams and live AI builds.
          </p>

          <div className="testimonials-stage">
            {/* Sticky Rotating Orange Emblem */}
            <div className="testimonial-sticky-emblem" aria-hidden="true">
              <svg className="quote-ring-svg" viewBox="0 0 260 260">
                <defs>
                  <path
                    id="impactCircle"
                    d="M 130, 130 m -98, 0 a 98,98 0 1,1 196,0 a 98,98 0 1,1 -196,0"
                  />
                </defs>
                <text
                  fill="#FF4D1A"
                  fontSize="15.5"
                  fontWeight="700"
                  letterSpacing="7.6"
                  opacity="0.72"
                  style={{ textTransform: 'uppercase' }}
                >
                  <textPath href="#impactCircle" startOffset="0%">
                    PRODUCTION PROOF · VERIFIED IMPACT ·
                  </textPath>
                </text>
              </svg>
              <span className="quote-center-mark">”</span>
            </div>

            {/* Staggered Floating Verified Impact Cards */}
            <div className="testimonials-cards-flow">
              {IMPACT_HIGHLIGHTS.map((item) => (
                <article
                  key={item.metricBadge}
                  data-reveal="true"
                  className={`testimonial-card testimonial-card--${item.side}`}
                >
                  <div className="impact-card-badge">{item.metricBadge}</div>
                  <p className="testimonial-quote">{item.quote}</p>
                  <div className="testimonial-footer">
                    <div className="testimonial-author-wrap">
                      <span className="testimonial-avatar" aria-hidden="true">
                        {item.initials}
                      </span>
                      <div>
                        <div className="testimonial-author">{item.context}</div>
                        <div className="testimonial-role">{item.year}</div>
                      </div>
                    </div>
                    <span className="testimonial-company">{item.organization}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING PROCESS & FREELANCE ENGAGEMENT — WARM BONE EDITORIAL BREAK */}
      <section
        id="process"
        className="pricing-section surface-bone"
        aria-label="How I Work and Engagement"
      >
        <div className="container">
          <div className="section-header-bar" data-reveal="true">
            <span className="section-slashes" aria-hidden="true">//</span>
            <h2 className="section-kicker">HOW I WORK</h2>
            <span className="section-slashes" aria-hidden="true">//</span>
          </div>

          <div className="pricing-toggle-wrap" data-reveal="true">
            <div className="pricing-toggle" role="tablist" aria-label="Engagement view">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'process'}
                className={`pricing-toggle-btn ${mode === 'process' ? 'active' : ''}`}
                onClick={() => setMode('process')}
              >
                ENGINEERING PROCESS
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'freelance'}
                className={`pricing-toggle-btn ${mode === 'freelance' ? 'active' : ''}`}
                onClick={() => setMode('freelance')}
              >
                <span>FREELANCE SPRINTS</span>
                <span className="save-badge">OPEN</span>
              </button>
            </div>
          </div>

          {mode === 'process' ? (
            <div className="pricing-grid" data-reveal="true">
              {ENGINEERING_PROCESS.map((pillar) => (
                <div key={pillar.step} className="pricing-col">
                  <div>
                    <div className="pricing-tier-head">
                      <span>{pillar.step}</span>
                      <span>//</span>
                    </div>
                    <div className="pricing-price">{pillar.headline}</div>
                    <div className="pricing-period">{pillar.name}</div>
                    <p className="pricing-desc">{pillar.subtitle}</p>

                    <ul className="pricing-features">
                      {pillar.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <button type="button" className="pill-btn" onClick={onOpenContact}>
                      <span>DISCUSS A ROLE OR BUILD</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="pricing-grid" data-reveal="true">
              {FREELANCE_TIERS.map((tier) => (
                <div key={tier.name} className="pricing-col">
                  <div>
                    <div className="pricing-tier-head">
                      <span>{tier.name}</span>
                      <span>//</span>
                    </div>
                    <div className="pricing-price">{tier.price}</div>
                    <div className="pricing-period">{tier.cadence}</div>
                    <p className="pricing-desc">{tier.subtitle}</p>

                    <ul className="pricing-features">
                      {tier.features.map((feat) => (
                        <li key={feat}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <button type="button" className="pill-btn" onClick={onOpenContact}>
                      <span>BOOK SPRINT</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Cinematic 3D Concentric Rings Quote Banner */}
          <div className="quote-banner" data-reveal="true">
            <div className="quote-rings-bg" aria-hidden="true">
              <span
                className="concentric-ring"
                style={{ width: '240px', height: '240px', animationDelay: '0s' }}
              />
              <span
                className="concentric-ring"
                style={{ width: '440px', height: '440px', animationDelay: '0.8s' }}
              />
              <span
                className="concentric-ring"
                style={{ width: '660px', height: '660px', animationDelay: '1.6s' }}
              />
              <span
                className="concentric-ring"
                style={{ width: '900px', height: '900px', animationDelay: '2.4s' }}
              />
            </div>

            <blockquote className="quote-banner-text">
              &ldquo;GOOD AI IS GOOD BUSINESS&rdquo;
            </blockquote>
            <div className="quote-banner-author">{PROFILE.fullName}</div>
            <div className="quote-banner-role">AI / ML Engineer &amp; Full-Stack Builder</div>
          </div>
        </div>
      </section>
    </>
  );
}
