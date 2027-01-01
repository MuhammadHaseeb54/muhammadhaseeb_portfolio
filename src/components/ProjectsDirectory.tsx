'use client';

import { useMemo, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from './icons/BrandIcons';
import { ADDITIONAL_LIVE_DEMOS, PROFILE, PROJECTS } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { ProjectCard } from './ProjectCard';
import { Card } from './ui/card';

const FILTERS = ['All', 'RAG', 'FastAPI', 'NLP', 'LLMs & Agents', 'Full-Stack'] as const;

export function ProjectsDirectory() {
  const [selected, setSelected] = useState<(typeof FILTERS)[number]>('All');

  const filteredProjects = useMemo(() => {
    if (selected === 'All') return PROJECTS;
    return PROJECTS.filter((project) => {
      const haystack = [project.category, ...project.technologies].join(' ').toLowerCase();
      if (selected === 'RAG') return haystack.includes('rag') || haystack.includes('faiss');
      if (selected === 'FastAPI') return haystack.includes('fastapi');
      if (selected === 'NLP') return haystack.includes('nlp') || haystack.includes('transformer');
      if (selected === 'LLMs & Agents')
        return haystack.includes('llama') || haystack.includes('groq') || haystack.includes('rag');
      if (selected === 'Full-Stack')
        return haystack.includes('next.js') || haystack.includes('react') || haystack.includes('nestjs');
      return true;
    });
  }, [selected]);

  return (
    <div className="space-y-12">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="tablist" aria-label="Filter projects by focus" className="flex flex-wrap gap-2">
          {FILTERS.map((filter) => {
            const active = selected === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(filter)}
                className={cn(
                  'rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all',
                  active
                    ? 'bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20'
                    : 'border border-slate-200/90 bg-white/70 text-slate-600 hover:border-blue-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white'
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400"
        >
          <GitHubIcon className="h-4 w-4" aria-hidden="true" />
          <span>View all repositories on GitHub</span>
        </a>
      </div>

      {/* Main 6 Featured Projects Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {/* Additional Verified Live Demos */}
      <Card className="p-6 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Additional Live Deployments
            </p>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-white">
              More Deployed AI Web Apps
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {ADDITIONAL_LIVE_DEMOS.map((demo) => (
              <a
                key={demo.name}
                href={demo.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-slate-50 px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-blue-500/50 hover:text-blue-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
              >
                <span>{demo.name}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
