import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Workflow,
} from 'lucide-react';
import { GitHubIcon } from '@/components/icons/BrandIcons';
import { FadeIn } from '@/components/MotionPrimitives';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { getProjectBySlug, PROJECTS } from '@/data/portfolio';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found' };
  }
  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to all projects</span>
      </Link>

      {/* Header */}
      <FadeIn className="mt-8 space-y-5">
        <Badge variant="aurora">{project.category}</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          {project.name}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          {project.overview}
        </p>

        {/* Verified Links Only */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'primary', size: 'md' })}
            >
              <span>Open Live Demo</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses({ variant: 'outline', size: 'md' })}
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              <span>View Source Code</span>
            </a>
          )}
        </div>
      </FadeIn>

      {/* Optional Actual Screenshot when provided */}
      {project.screenshot && (
        <FadeIn delay={0.06} className="mt-10">
          <Card className="overflow-hidden p-2">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl">
              <Image
                src={project.screenshot}
                alt={`${project.name} application interface`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover"
              />
            </div>
          </Card>
        </FadeIn>
      )}

      {/* Problem Statement & Proposed Solution */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <FadeIn>
          <Card className="h-full p-6 sm:p-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              01 · Problem Statement
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
              The Challenge
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.problemStatement}
            </p>
          </Card>
        </FadeIn>

        <FadeIn delay={0.06}>
          <Card className="h-full p-6 sm:p-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              02 · Proposed Solution
            </p>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-950 dark:text-white">
              System Approach
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {project.proposedSolution}
            </p>
          </Card>
        </FadeIn>
      </div>

      {/* System Workflow */}
      <FadeIn delay={0.08} className="mt-6">
        <Card className="p-6 sm:p-7">
          <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400">
            <Workflow className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-xs font-semibold uppercase tracking-widest">
              03 · System Workflow
            </span>
          </div>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
            {project.workflow.map((stage, index) => (
              <div key={stage} className="flex items-center gap-2 sm:gap-2.5">
                <div className="w-full rounded-xl border border-blue-500/25 bg-gradient-to-r from-violet-500/10 via-blue-500/10 to-cyan-500/10 px-3.5 py-2 font-mono text-xs font-medium text-slate-900 sm:w-auto dark:border-cyan-400/30 dark:text-slate-100">
                  <span className="mr-1.5 text-blue-600 dark:text-cyan-400">0{index + 1}</span>
                  {stage}
                </div>
                {index < project.workflow.length - 1 && (
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 shrink-0 text-slate-400 sm:block dark:text-slate-500"
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </Card>
      </FadeIn>

      {/* Key Features & Technology Stack */}
      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <FadeIn className="md:col-span-7">
          <Card className="h-full p-6 sm:p-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              04 · Key Features
            </p>
            <ul className="mt-4 space-y-3">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Card>
        </FadeIn>

        <FadeIn delay={0.06} className="md:col-span-5">
          <Card className="h-full p-6 sm:p-7">
            <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400">
              <Layers className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                05 · Technology Stack
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="default">
                  {tech}
                </Badge>
              ))}
            </div>
          </Card>
        </FadeIn>
      </div>

      {/* Next Project Link */}
      <FadeIn className="mt-12">
        <Link
          href={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/80 p-6 transition-all hover:border-blue-500/40 dark:border-slate-800 dark:bg-[#0c1222]/80 dark:hover:border-cyan-400/40"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Next Case Study
            </p>
            <p className="mt-1 font-display text-xl font-bold text-slate-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-300">
              {nextProject.name}
            </p>
          </div>
          <ArrowRight
            className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-cyan-400"
            aria-hidden="true"
          />
        </Link>
      </FadeIn>
    </div>
  );
}
