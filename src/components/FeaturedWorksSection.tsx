'use client';

import { useEffect, useState } from 'react';
import { PROJECTS, ProjectItem } from '@/data/portfolio';

interface FeaturedWorksSectionProps {
  onOpenContact: () => void;
}

function ProjectMockupVisual({ project }: { project: ProjectItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotPath && !imgFailed) {
    return (
      <img
        src={project.screenshotPath}
        alt={`${project.title} live interface preview`}
        onError={() => setImgFailed(true)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    );
  }

  switch (project.mockupType) {
    case 'resume':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at 82% 24%, #1e3157 0%, #0d121f 62%, #090b10 100%)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              background: '#0c0c0c',
              borderRadius: '14px',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '20px',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display), sans-serif',
                  fontSize: '24px',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                }}
              >
                resume<span style={{ color: '#ff4d1a' }}>.ai</span>
              </span>
              <span
                style={{
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono), monospace',
                  padding: '5px 12px',
                  borderRadius: '99px',
                  background: 'rgba(255,77,26,0.15)',
                  color: '#ff8c37',
                  border: '1px solid rgba(255,77,26,0.35)',
                }}
              >
                ATS SCORE · 94/100
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.2fr 0.8fr',
                gap: '16px',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: '10px', color: '#8a8a8a', marginBottom: '6px' }}>
                  SEMANTIC MATCH ENGINE
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display), sans-serif',
                    fontSize: 'clamp(15px, 1.9vw, 22px)',
                    fontWeight: 700,
                    lineHeight: 1.2,
                  }}
                >
                  Sentence Transformers &amp; Skill Gap Diagnostics
                </div>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  background: '#151515',
                  padding: '12px',
                  borderRadius: '10px',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
              >
                {['FastAPI Match', 'Skill Gaps', 'AI Questions'].map((item, i) => (
                  <div
                    key={item}
                    style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px' }}
                  >
                    <span style={{ color: '#aaa' }}>{item}</span>
                    <span style={{ color: i === 0 ? '#4ade80' : '#fff', fontWeight: 700 }}>
                      {['96%', '3 Found', '12 Gen'][i]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {project.tags.slice(0, 4).map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: '9px',
                    fontFamily: 'var(--font-mono), monospace',
                    padding: '4px 10px',
                    borderRadius: '99px',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: '#ccc',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case 'sales':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #e5521f 0%, #992e10 52%, #180d14 100%)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '10px',
              fontFamily: 'var(--font-mono), monospace',
              opacity: 0.85,
            }}
          >
            <span>OPENAI AGENT</span>
            <span>LIVE QUALIFIER</span>
          </div>

          <div
            style={{
              width: '84px',
              height: '84px',
              margin: '0 auto',
              borderRadius: '22px',
              background: '#ffffff',
              color: '#0c0c0c',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 22px 50px rgba(0,0,0,0.45)',
              transform: 'rotate(-8deg)',
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M12 3L21 19H15.5L12 12.5L8.5 19H3L12 3Z" fill="currentColor" />
            </svg>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                fontFamily: 'var(--font-display), sans-serif',
                fontSize: '19px',
                fontWeight: 800,
              }}
            >
              3.2× LEAD CONVERSION
            </div>
            <div style={{ fontSize: '11px', opacity: 0.82, marginTop: '4px' }}>
              Autonomous Chat · FastAPI + Postgres
            </div>
          </div>
        </div>
      );

    case 'rag':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(145deg, #1f2b42 0%, #131826 52%, #0a0d14 100%)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '11px',
                color: '#e5a572',
              }}
            >
              VECTOR ENGINE · FAISS + LANGCHAIN
            </span>
            <span
              style={{
                padding: '5px 12px',
                borderRadius: '99px',
                background: 'rgba(255,255,255,0.08)',
                fontSize: '10px',
                fontFamily: 'var(--font-mono), monospace',
              }}
            >
              SUB-200MS RETRIEVAL
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px',
              margin: '16px 0',
            }}
          >
            {[
              { k: 'EMBEDDINGS', v: '768-dim' },
              { k: 'RECALL@5', v: '97.8%' },
              { k: 'GROUNDED', v: '100%' },
            ].map((stat) => (
              <div
                key={stat.k}
                style={{
                  background: 'rgba(0,0,0,0.45)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '14px',
                }}
              >
                <div
                  style={{
                    fontSize: '9px',
                    color: '#999',
                    fontFamily: 'var(--font-mono), monospace',
                  }}
                >
                  {stat.k}
                </div>
                <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '4px' }}>{stat.v}</div>
              </div>
            ))}
          </div>

          <div
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 0.95,
            }}
          >
            RAG E-Commerce
          </div>
        </div>
      );

    case 'erp':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at 20% 20%, #2a2438 0%, #111422 65%, #090b10 100%)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono), monospace',
                fontSize: '10px',
                color: '#8a8a8a',
              }}
            >
              NEXT.JS · NESTJS · POSTGRESQL
            </span>
            <span
              style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#ff3b30' }}
            />
          </div>

          <div
            style={{
              fontFamily: 'var(--font-display), sans-serif',
              fontSize: 'clamp(28px, 4.4vw, 54px)',
              fontWeight: 800,
              letterSpacing: '-0.05em',
              lineHeight: 0.92,
              color: 'rgba(255,255,255,0.14)',
              textTransform: 'uppercase',
            }}
          >
            ENTERPRISE
            <br />
            <span style={{ color: '#ffffff' }}>ERP SUITE</span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#aaa',
            }}
          >
            <span>Inventory · HR · Analytics</span>
            <span style={{ color: '#fff', fontWeight: 700 }}>TypeScript Full-Stack</span>
          </div>
        </div>
      );

    case 'paper':
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(155deg, #321d16 0%, #121623 58%, rgba(255,77,26,0.28) 100%)',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono), monospace',
              fontSize: '10px',
              color: '#ff8c37',
              letterSpacing: '0.1em',
            }}
          >
            HUGGINGFACE TRANSFORMERS
          </span>

          <div
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '14px',
              padding: '18px',
              transform: 'rotate(-4deg)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '18px', marginBottom: '6px' }}>Paper.AI</div>
            <div style={{ fontSize: '11px', color: '#bbb', lineHeight: 1.5 }}>
              Extracts methodology, key findings &amp; citations in seconds.
            </div>
          </div>

          <div
            style={{
              fontSize: '11px',
              color: '#8a8a8a',
              fontFamily: 'var(--font-mono), monospace',
            }}
          >
            85% FASTER LITERATURE REVIEW
          </div>
        </div>
      );

    case 'sentiment':
    default:
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at 60% 35%, #162432 0%, #0b0e13 70%)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '10px',
              fontFamily: 'var(--font-mono), monospace',
              color: '#7dd3fc',
            }}
          >
            <span>EXPLAINABLE AI</span>
            <span>REAL-TIME STREAM</span>
          </div>

          <div
            style={{
              width: 'min(100%, 280px)',
              margin: '0 auto',
              background: '#11161d',
              border: '1px solid rgba(125,211,252,0.2)',
              borderRadius: '18px',
              padding: '18px',
            }}
          >
            <div style={{ fontSize: '11px', color: '#94a3b8' }}>Live Sentiment Index</div>
            <div style={{ fontSize: '34px', fontWeight: 800, margin: '6px 0', color: '#38bdf8' }}>
              88.4%
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: '99px',
                background: '#1e293b',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: '88%',
                  height: '100%',
                  background: 'linear-gradient(90deg, #38bdf8, #4ade80)',
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '11px',
              color: '#94a3b8',
            }}
          >
            <span>Flask · Scikit-learn · GenAI</span>
            <span style={{ color: '#fff' }}>Live Telemetry</span>
          </div>
        </div>
      );
  }
}

function ProjectCard({
  project,
  compact = false,
  onSelect,
}: {
  project: ProjectItem;
  compact?: boolean;
  onSelect: (p: ProjectItem) => void;
}) {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <article
      data-reveal="true"
      className={`project-card ${compact ? 'project-card--compact' : ''}`}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      <div
        className="project-visual-wrap"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMove}
      >
        <div className="project-mockup-canvas">
          <ProjectMockupVisual project={project} />
        </div>

        {/* Magnetic Floating White "VIEW" Pill Cursor */}
        <span
          className={`project-view-pill ${hovered ? 'active' : ''}`}
          style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
          aria-hidden="true"
        >
          CASE STUDY
        </span>
      </div>

      <div className="project-meta-row">
        <div>
          <h3 className="project-title-roll">
            <span className="project-title-roll-inner">
              <span>{project.title}</span>
              <span aria-hidden="true">{project.title}</span>
            </span>
          </h3>
          <div className="project-cats">
            {project.categories.map((cat) => (
              <span key={cat}>{cat}</span>
            ))}
          </div>
        </div>

        <span className="project-arrow-btn" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path
              d="M6 3L11 8L6 13"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </article>
  );
}

export function FeaturedWorksSection({ onOpenContact }: FeaturedWorksSectionProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [p0, p1, p2, p3, p4, p5] = PROJECTS;

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  return (
    <section id="works" className="works-section" aria-label="Featured Works">
      <div className="container">
        <div className="section-header-bar" data-reveal="true">
          <span className="section-slashes" aria-hidden="true">//</span>
          <h2 className="section-kicker">FEATURED WORKS</h2>
          <span className="section-slashes" aria-hidden="true">//</span>
        </div>

        <p className="section-subcopy" data-reveal="true">
          A curated selection of AI &amp; full-stack systems. Click any project to inspect its
          architecture pipeline, engineering trade-offs, and measured impact.
        </p>

        {/* Asymmetric Editorial Flow */}
        <div className="works-editorial-flow">
          <div className="works-row-pair works-row-pair--wide-left">
            <ProjectCard project={p0} onSelect={setSelectedProject} />
            <ProjectCard project={p1} compact onSelect={setSelectedProject} />
          </div>

          <div className="works-row-single--offset">
            <ProjectCard project={p2} onSelect={setSelectedProject} />
          </div>

          <div className="works-row-single--center">
            <ProjectCard project={p3} onSelect={setSelectedProject} />
          </div>

          <div className="works-row-pair works-row-pair--wide-right">
            <ProjectCard project={p4} compact onSelect={setSelectedProject} />
            <ProjectCard project={p5} onSelect={setSelectedProject} />
          </div>
        </div>

        {/* Centered "+ HIRE ME / AI ENGINEERING" Action Trigger */}
        <button
          type="button"
          className="hire-center-trigger"
          onClick={onOpenContact}
          data-reveal="true"
        >
          <span className="hire-plus" aria-hidden="true">+</span>
          <span className="hire-label">HIRE ME</span>
          <span className="hire-sub">AI &amp; FULL-STACK ENGINEERING</span>
        </button>
      </div>

      {/* Upgraded Technical Case Study Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} technical case study`}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-panel modal-panel--wide" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close case study"
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>

            <div className="case-kicker">
              {selectedProject.categories.join(' · ')} — {selectedProject.metric}
            </div>

            <h3 className="case-title">{selectedProject.title}</h3>
            <p className="case-subtitle">{selectedProject.subtitle}</p>

            {/* Measured Impact Strip */}
            <div className="case-stats-grid">
              {selectedProject.caseStudy.impactStats.map((stat) => (
                <div key={stat.label} className="case-stat-box">
                  <span className="case-stat-label">{stat.label}</span>
                  <span className="case-stat-val">{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Problem Statement */}
            <div className="case-block">
              <div className="case-block-label">01 // PROBLEM STATEMENT</div>
              <p className="case-block-text">{selectedProject.caseStudy.problem}</p>
            </div>

            {/* System Architecture Pipeline */}
            <div className="case-block">
              <div className="case-block-label">02 // SYSTEM ARCHITECTURE</div>
              <div className="arch-flow">
                {selectedProject.caseStudy.architecture.map((node, idx) => (
                  <div key={node} className="arch-node-wrap">
                    <span className="arch-node">{node}</span>
                    {idx < selectedProject.caseStudy.architecture.length - 1 && (
                      <span className="arch-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Engineering Decisions */}
            <div className="case-block">
              <div className="case-block-label">03 // ENGINEERING DECISIONS &amp; TRADE-OFFS</div>
              <ul className="case-decisions-list">
                {selectedProject.caseStudy.decisions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '18px' }}>
              {selectedProject.tags.map((tag) => (
                <span key={tag} className="skill-pill">
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn"
                  style={{ borderColor: '#ff4d1a', background: 'rgba(255,77,26,0.14)' }}
                >
                  <span>LIVE DEMO ↗</span>
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn"
              >
                <span>GITHUB REPO ↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
