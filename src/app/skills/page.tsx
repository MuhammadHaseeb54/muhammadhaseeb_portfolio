import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import { FadeIn } from '@/components/MotionPrimitives';
import { TechnicalSkillsSection } from '@/components/TechnicalSkillsSection';
import { buttonClasses } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Technical Skills',
  description:
    'Technical skills of Muhammad Haseeb across Programming (Python, SQL), AI & Generative AI (NLP, LLMs, RAG, Scikit-learn), Data Analysis, FastAPI, PostgreSQL, FAISS, and Docker.',
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <TechnicalSkillsSection asPageHeading />

      <FadeIn className="pb-8 text-center">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/projects" className={buttonClasses({ variant: 'primary', size: 'md' })}>
            <span>See These Skills in Action</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className={buttonClasses({ variant: 'outline', size: 'md' })}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contact Me</span>
          </Link>
        </div>
      </FadeIn>
    </div>
  );
}
