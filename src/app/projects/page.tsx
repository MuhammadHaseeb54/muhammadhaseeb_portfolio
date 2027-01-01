import type { Metadata } from 'next';
import { FadeIn } from '@/components/MotionPrimitives';
import { ProjectsDirectory } from '@/components/ProjectsDirectory';
import { Badge } from '@/components/ui/badge';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Explore AI, RAG, NLP, LLM, and full-stack software projects built by Muhammad Haseeb including Shopora AI, ResuMind AI, ResearchMind AI, NexLead AI, HireVision AI, and Enterprise ERP.',
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <FadeIn className="mb-12 max-w-2xl space-y-4">
        <Badge variant="aurora">Portfolio Work</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Selected <span className="aurora-gradient-text">AI &amp; Engineering</span> Projects
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Practical applications spanning retrieval-augmented generation, semantic recruitment,
          academic summarization, sales lead intelligence, multimodal interviewing, and enterprise
          management.
        </p>
      </FadeIn>

      <ProjectsDirectory />
    </div>
  );
}
