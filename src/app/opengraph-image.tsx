import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'HASEEB.AI — Muhammad Haseeb | AI / ML Engineer & Full-Stack Developer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#090B10',
          backgroundImage:
            'radial-gradient(circle at 86% 88%, rgba(255, 77, 26, 0.42) 0%, rgba(255, 140, 55, 0.14) 26%, transparent 55%), radial-gradient(circle at 16% 18%, rgba(59, 130, 246, 0.28) 0%, transparent 48%)',
          color: '#F5F3EE',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            letterSpacing: '0.14em',
            color: '#94A3B8',
          }}
        >
          <span style={{ color: '#F5F3EE', fontWeight: 800 }}>HASEEB®</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: '#4ADE80',
                display: 'inline-block',
              }}
            />
            AVAILABLE FOR AI / ML ROLES &amp; BUILDS
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
              display: 'flex',
            }}
          >
            HASEEB<span style={{ color: '#60A5FA' }}>.</span>
            <span style={{ color: '#FF4D1A' }}>AI</span>
          </div>
          <div
            style={{
              fontSize: 30,
              fontWeight: 700,
              color: '#E2E8F0',
              letterSpacing: '0.03em',
            }}
          >
            MUHAMMAD HASEEB — AI / ML ENGINEER &amp; FULL-STACK DEVELOPER
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(148,163,184,0.2)',
            paddingTop: 28,
            fontSize: 22,
            color: '#94A3B8',
          }}
        >
          <span>40% LOWER LATENCY · 10× API SCALE · RAG &amp; LLMS</span>
          <span style={{ color: '#F5F3EE', fontWeight: 700 }}>LAHORE, PK · WORLDWIDE</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
