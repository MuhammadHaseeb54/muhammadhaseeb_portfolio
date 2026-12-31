'use client';

import { useEffect, useState } from 'react';
import { SERVICES } from '@/data/portfolio';

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  // Auto-cycle smoothly like the video (00:03 - 00:06) when user is not actively hovering
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isHovered]);

  const activeService = SERVICES[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 24, y: ny * 18 });
  };

  return (
    <section id="services" className="services-section" aria-label="Services">
      <div className="container">
        <div className="section-header-bar">
          <span className="section-slashes" aria-hidden="true">//</span>
          <h2 className="section-kicker">SERVICES</h2>
          <span className="section-slashes" aria-hidden="true">//</span>
        </div>

        <div
          className="services-stage"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setMouseOffset({ x: 0, y: 0 });
          }}
          onMouseMove={handleMouseMove}
        >
          {/* Floating 3D UI Preview Cards (Video 00:03 - 00:06) */}
          <div className="service-floating-layer" aria-hidden="true">
            {SERVICES.map((service, sIdx) =>
              service.cards.map((card, cIdx) => {
                const isVisible = sIdx === activeIndex;
                const depth = (cIdx % 2 === 0 ? 1 : -1) * 0.8;
                return (
                  <div
                    key={`${service.id}-${card.position}`}
                    className={`service-float-card service-float-card--${card.position} ${
                      isVisible ? 'visible' : ''
                    }`}
                    style={{
                      background:
                        card.accent === '#F5F5F5' || card.accent === '#EAEAEA'
                          ? '#F3F3F3'
                          : `linear-gradient(145deg, ${card.accent}, #121212)`,
                      transform: isVisible
                        ? `translate3d(${mouseOffset.x * depth}px, ${mouseOffset.y * depth}px, 0) scale(1) rotate(var(--card-rot, 0deg))`
                        : undefined,
                    }}
                  >
                    <div className="float-card-inner">
                      <span className="float-card-tag">{card.tag}</span>
                      <span className="float-card-title">{card.label}</span>
                      <span className="float-card-metric">{card.metric}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Giant Stacked Kinetic Service Titles */}
          <div className="services-stack" role="tablist" aria-label="Core Services">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={0}
                  className={`service-word-row ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="service-side-note service-side-note--left">
                    {service.subLeft.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>

                  <span className="service-word">{service.title}</span>

                  <div className="service-side-note service-side-note--right">
                    {service.subRight.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
