import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Compass,
  Cpu,
  Download,
  MapPin,
  Target,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import { FadeIn } from '@/components/MotionPrimitives';
import { TechnicalSkillsSection } from '@/components/TechnicalSkillsSection';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EDUCATION, PROFILE } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Learn about Muhammad Haseeb — AI / Machine Learning Engineer in Pakistan specializing in Generative AI, LLMs, RAG pipelines, NLP, and practical AI software engineering.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Header & Intro */}
      <FadeIn className="grid items-start gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <Badge variant="aurora">About Me</Badge>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Muhammad Haseeb —{' '}
            <span className="aurora-gradient-text">AI / ML Engineer</span>
          </h1>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {PROFILE.aboutSummary}
          </p>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
            My work centers on building practical AI applications—including retrieval-augmented
            generation pipelines, LLM-powered tools, NLP summarization services, and backend APIs
            that connect machine learning models to usable web interfaces.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={PROFILE.cvUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'primary', size: 'md' })}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download CV</span>
            </a>
            <Link href="/projects" className={buttonClasses({ variant: 'outline', size: 'md' })}>
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs lg:col-span-5 lg:max-w-none">
          <Card className="overflow-hidden p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
              <Image
                src={PROFILE.portrait}
                alt={`Portrait of ${PROFILE.name}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top"
              />
            </div>
            <div className="mt-3 space-y-2 rounded-xl border border-slate-200/70 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-blue-600 dark:text-cyan-400" />
                <span>{PROFILE.city}</span>
              </div>
              <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {EDUCATION.degree} · {EDUCATION.institution} (CGPA {EDUCATION.cgpa})
              </p>
              <div className="flex items-center gap-3 pt-1 text-xs font-medium">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-400"
                >
                  <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-cyan-400"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </Card>
        </div>
      </FadeIn>

      {/* AI/ML Interests & Career Goals */}
      <section aria-label="AI interests and career goals" className="mt-16 grid gap-6 md:grid-cols-2">
        <FadeIn>
          <Card className="h-full p-7">
            <div className="flex items-center gap-2.5 text-blue-600 dark:text-cyan-400">
              <Cpu className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                AI / ML Engineering Interests
              </h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              {PROFILE.aboutInterests.map((interest) => (
                <li key={interest} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </Card>
        </FadeIn>

        <FadeIn delay={0.08}>
          <Card className="h-full p-7">
            <div className="flex items-center gap-2.5 text-blue-600 dark:text-cyan-400">
              <Target className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                Career Goals
              </h2>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {PROFILE.careerGoals}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Badge variant="aurora">AI / ML Engineer</Badge>
              <Badge variant="aurora">GenAI &amp; RAG Systems</Badge>
              <Badge variant="aurora">NLP &amp; FastAPI</Badge>
            </div>
          </Card>
        </FadeIn>
      </section>

      {/* Technical Skills (Template Layout with Icon-Badged Pills) */}
      <TechnicalSkillsSection className="mt-8 pb-4" />

      {/* Development Approach */}
      <section aria-label="Development approach" className="mt-16">
        <FadeIn className="mb-8">
          <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest">
              Engineering Philosophy
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white">
            Development Approach
          </h2>
        </FadeIn>

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.developmentApproach.map((item, idx) => (
            <FadeIn key={item.title} delay={idx * 0.06}>
              <Card className="h-full p-6">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
