'use client';

import { AWARDS, TIMELINE_COLUMNS } from '@/data/portfolio';

export function AwardsAndTimelineSection() {
  return (
    <>
      {/* AWARDS & CERTIFICATIONS WITH 3D PERSPECTIVE HOVER RIBBON (Video 00:22 - 00:26) */}
      <section id="awards" className="awards-section" aria-label="Awards and Certifications">
        <div className="container">
          <div className="section-header-bar" data-reveal="true">
            <span className="section-slashes" aria-hidden="true">//</span>
            <h2 className="section-kicker">AWARDS &amp; CERTS</h2>
            <span className="section-slashes" aria-hidden="true">//</span>
          </div>

          <p className="section-subcopy" data-reveal="true">
            While my primary goal is shipping reliable production systems, recognition and
            verified milestones keep me driven to engineer the best value for every team.
          </p>

          <div className="awards-list" data-reveal="true">
            {AWARDS.map((award) => (
              <div key={award.title} className="award-row" tabIndex={0}>
                {/* 3D Tilted Perspective Preview Ribbon on Hover */}
                <div
                  className="award-ribbon-3d"
                  style={{ background: award.gradient }}
                  aria-hidden="true"
                >
                  <span>{award.org}</span>
                  <span>{award.highlight}</span>
                  <span>{award.category} ↗</span>
                </div>

                <span className="award-org">{award.org}</span>
                <span className="award-title">{award.title}</span>
                <span className="award-cat">{award.category}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & EXPERIENCE TIMELINE — WARM BONE EDITORIAL BREAK */}
      <section
        id="experience"
        className="timeline-section surface-bone"
        aria-label="Education and Experience"
      >
        <div className="container">
          <div className="section-header-bar" data-reveal="true">
            <span className="section-slashes" aria-hidden="true">//</span>
            <h2 className="section-kicker">EDUCATION &amp; EXPERIENCE</h2>
            <span className="section-slashes" aria-hidden="true">//</span>
          </div>

          <div className="timeline-grid" data-reveal="true">
            {TIMELINE_COLUMNS.map((col) => (
              <div key={col.period} className="timeline-col">
                <div className="timeline-period">{col.period}</div>
                {col.items.map((item) => (
                  <div key={item.role} className="timeline-item">
                    <h3 className="timeline-role">{item.role}</h3>
                    <span className="timeline-org">{item.org}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
