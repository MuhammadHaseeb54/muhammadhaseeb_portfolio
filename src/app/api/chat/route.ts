import { NextResponse } from 'next/server';
import { KNOWLEDGE_CHUNKS, KnowledgeChunk } from '@/data/portfolio';

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9%+ ]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function retrieveTopChunks(query: string, topK = 3): { chunk: KnowledgeChunk; score: number }[] {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) {
    return KNOWLEDGE_CHUNKS.slice(0, 2).map((chunk) => ({ chunk, score: 1 }));
  }

  const scored = KNOWLEDGE_CHUNKS.map((chunk) => {
    const contentLower = chunk.content.toLowerCase();
    const sourceLower = chunk.source.toLowerCase();
    let score = 0;

    for (const tok of queryTokens) {
      if (chunk.keywords.some((kw) => kw.includes(tok) || tok.includes(kw))) {
        score += 3;
      }
      if (sourceLower.includes(tok)) {
        score += 2;
      }
      if (contentLower.includes(tok)) {
        score += 1.2;
      }
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const hits = scored.filter((s) => s.score > 0).slice(0, topK);
  if (hits.length > 0) return hits;

  return [
    { chunk: KNOWLEDGE_CHUNKS[0], score: 0.5 },
    { chunk: KNOWLEDGE_CHUNKS[4], score: 0.4 },
  ];
}

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const { question } = (await request.json()) as { question?: string };
    const cleanQuestion = question?.trim() ?? '';

    if (!cleanQuestion) {
      return NextResponse.json(
        { ok: false, error: 'Please ask a question about Muhammad Haseeb.' },
        { status: 400 }
      );
    }

    const retrieved = retrieveTopChunks(cleanQuestion, 3);
    const citations = retrieved.map((r) => r.chunk.source);
    const contextBlock = retrieved
      .map((r) => `[${r.chunk.source}]: ${r.chunk.content}`)
      .join('\n');

    // Optional live OpenAI synthesis when OPENAI_API_KEY is configured
    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      try {
        const llmRes = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${openAiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
            temperature: 0.2,
            max_tokens: 220,
            messages: [
              {
                role: 'system',
                content:
                  'You are Haseeb.AI, a concise technical portfolio assistant for Muhammad Haseeb (AI/ML Engineer). Answer ONLY using the provided grounded context. Be crisp, factual, and recruiter-friendly.',
              },
              {
                role: 'user',
                content: `Context:\n${contextBlock}\n\nQuestion: ${cleanQuestion}`,
              },
            ],
          }),
        });

        if (llmRes.ok) {
          const data = (await llmRes.json()) as {
            choices?: { message?: { content?: string } }[];
          };
          const answer = data.choices?.[0]?.message?.content?.trim();
          if (answer) {
            return NextResponse.json({
              ok: true,
              answer,
              citations,
              engine: 'RAG + OpenAI',
              latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
            });
          }
        }
      } catch {
        // Fall back smoothly to deterministic grounded RAG synthesis below
      }
    }

    // Deterministic grounded synthesis directly from top retrieved chunks
    const topChunks = retrieved.slice(0, 2);
    const synthesized = topChunks.map((r) => r.chunk.content).join(' ');

    return NextResponse.json({
      ok: true,
      answer: synthesized,
      citations,
      engine: 'Grounded Local RAG',
      latencyMs: Math.max(1, Math.round(performance.now() - startedAt)),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not process RAG query.' },
      { status: 400 }
    );
  }
}
