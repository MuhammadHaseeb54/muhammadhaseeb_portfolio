import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'HASEEB.AI — Muhammad Haseeb | AI / Machine Learning Engineer';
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
          backgroundColor: '#060913',
          backgroundImage:
            'radial-gradient(circle at 18% 18%, rgba(139, 92, 246, 0.34) 0%, transparent 48%), radial-gradient(circle at 84% 22%, rgba(6, 182, 212, 0.28) 0%, transparent 46%), radial-gradient(circle at 52% 90%, rgba(59, 130, 246, 0.26) 0%, transparent 50%)',
          color: '#F8FAFC',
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
            fontSize: 22,
            letterSpacing: '0.12em',
            color: '#94A3B8',
          }}
        >
          <span style={{ color: '#F8FAFC', fontWeight: 800 }}>HASEEB.AI</span>
          <span>AI / MACHINE LEARNING ENGINEER · PAKISTAN</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
            }}
          >
            Building Intelligent AI Systems &amp; GenAI Applications.
          </div>
          <div style={{ fontSize: 26, color: '#CBD5E1' }}>
            Muhammad Haseeb — LLMs · RAG · NLP · FastAPI · Machine Learning
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(148,163,184,0.22)',
            paddingTop: 26,
            fontSize: 20,
            color: '#94A3B8',
          }}
        >
          <span>Shopora AI · ResuMind AI · ResearchMind AI · NexLead AI · HireVision AI</span>
          <span style={{ color: '#38BDF8', fontWeight: 700 }}>BS AI · CGPA 3.72</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
