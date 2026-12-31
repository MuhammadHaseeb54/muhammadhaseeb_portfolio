'use client';

import { useEffect, useRef, useState } from 'react';
import { ABOUT_SKILLS, METRICS, PROFILE, TRUSTED_LOGOS } from '@/data/portfolio';
import { WireframeGlobe } from './HeroSection';

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 1200;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="metric-value">
      {count}
      {suffix}
    </div>
  );
}

export function WhoAmISection() {
  const [slatShift, setSlatShift] = useState(0);

  return (
    <section id="about" className="whoami-section" aria-label="Who Am I">
      <div className="container">
        <div className="section-header-bar" data-reveal="true">
          <span className="section-slashes" aria-hidden="true">//</span>
          <h2 className="section-kicker">WHO AM I</h2>
          <span className="section-slashes" aria-hidden="true">//</span>
        </div>

        <div className="whoami-hero-stage">
          {/* Top-Left Location & Skill Pills (Video 00:17 - 00:18) */}
          <div className="whoami-top-left">
            <h3 className="whoami-location">
              LAHORE,
              <br />
              PK <span className="dim-word">BASED</span>
            </h3>

            <div className="whoami-skill-pills">
              {ABOUT_SKILLS.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>

            <div style={{ marginTop: '28px' }}>
              <WireframeGlobe />
            </div>
          </div>

          {/* Iconic Vertical Slatted Amber-Lit Portrait (Video 00:17 - 00:19) */}
          <div
            className="slatted-portrait-container"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const nx = (e.clientX - rect.left) / rect.width - 0.5;
              setSlatShift(nx * 10);
            }}
            onMouseLeave={() => setSlatShift(0)}
          >
            <img
              src={PROFILE.portrait}
              alt="Portrait of Muhammad Haseeb, AI and Machine Learning Engineer"
              className="slatted-portrait-img"
              width={440}
              height={586}
            />
            <div className="slatted-louvers" aria-hidden="true">
              {Array.from({ length: 13 }).map((_, idx) => (
                <span
                  key={idx}
                  className="slat-bar"
                  style={{
                    transform: `translateX(${slatShift * ((idx - 6) * 0.16)}px)`,
                  }}
                />
              ))}
            </div>
            <div className="slatted-portrait-fade" aria-hidden="true" />
          </div>

          {/* Overlapping Split Role Typography + Bio (Video 00:19 - 00:20) */}
          <div className="whoami-bottom-overlay">
            <div className="whoami-role-right-top">AI ENGINEER /</div>
            <div className="whoami-role-big">
              ML
              <br />
              DEVELOPER
            </div>
            <p className="whoami-bio-copy">{PROFILE.aboutBio}</p>
          </div>
        </div>

        {/* 3-Column Scroll-Animated Metrics (Video 00:19 - 00:20) */}
        <div className="metrics-grid">
          {METRICS.map((metric) => (
            <div key={metric.label} className="metric-cell">
              <span className="metric-label">{metric.label}</span>
              <AnimatedCounter target={metric.value} suffix={metric.suffix} />
            </div>
          ))}
        </div>

        {/* Download CV / Resume Button (Video 00:20 - 00:21) */}
        <div className="cv-download-wrap">
          <a
            href={PROFILE.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="pill-btn"
          >
            <span>DOWNLOAD CV/RESUME</span>
          </a>
        </div>

        {/* Trusted Technologies & Organizations Marquee (Video 00:21 - 00:22) */}
        <div className="trusted-section">
          <div className="trusted-label">TRUSTED TECHNOLOGIES &amp; ORGANIZATIONS</div>
          <div className="logo-marquee-wrap" aria-hidden="true">
            <div className="logo-marquee-track">
              {[...TRUSTED_LOGOS, ...TRUSTED_LOGOS].map((name, i) => (
                <span key={`${name}-${i}`} className="logo-marquee-item">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
