import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { FadeIn } from '@/components/MotionPrimitives';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EXPERIENCE } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Professional AI/ML Engineering and Data Science experience of Muhammad Haseeb at Developer Hub Corporation and Prodigy InfoTech.',
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <FadeIn className="max-w-2xl space-y-4">
        <Badge variant="aurora">Career Timeline</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Professional <span className="aurora-gradient-text">Experience</span>
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Hands-on industry work developing predictive machine learning models, LLM chatbot
          applications, and computer vision solutions.
        </p>
      </FadeIn>

      <div className="mt-12 space-y-6">
        {EXPERIENCE.map((item, idx) => (
          <FadeIn key={item.company} delay={idx * 0.08}>
            <Card className="relative overflow-hidden p-7 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-violet-500 via-blue-500 to-cyan-400"
              />
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Briefcase
                      className="h-4 w-4 text-blue-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                      {item.type}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    {item.role}
                  </h2>
                  <p className="mt-0.5 text-base font-medium text-slate-700 dark:text-slate-300">
                    {item.company}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 font-mono text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
                  <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>{item.period}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-3 border-t border-slate-200/70 pt-6 dark:border-slate-800">
                {item.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
                  >
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn className="mt-12 flex flex-wrap gap-3">
        <Link href="/projects" className={buttonClasses({ variant: 'primary', size: 'md' })}>
          <span>See Projects Built</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/education" className={buttonClasses({ variant: 'outline', size: 'md' })}>
          <span>Education &amp; Certifications</span>
        </Link>
      </FadeIn>
    </div>
  );
}
