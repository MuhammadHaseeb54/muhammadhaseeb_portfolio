import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ExternalLink, Layers } from 'lucide-react';
import { GitHubIcon } from './icons/BrandIcons';
import { ProjectItem } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

export function ProjectCard({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        'group flex h-full flex-col overflow-hidden hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:border-cyan-400/35',
        className
      )}
    >
      {/* Visual Header: Crisp 16:9 Project Showcase Image with Overlay Badge */}
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          'relative block overflow-hidden border-b border-slate-200/70 bg-gradient-to-br dark:border-slate-800/80',
          project.screenshot ? 'aspect-[16/9] w-full bg-[#070b18]' : 'flex min-h-[10.5rem] flex-col justify-between gap-4 p-4 sm:min-h-[11rem] sm:p-5',
          project.accentFrom,
          project.accentTo
        )}
      >
        {project.screenshot ? (
          <>
            <Image
              src={project.screenshot}
              alt={`${project.name} visual preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 620px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b18]/80 via-[#070b18]/15 to-transparent"
            />
            <div className="absolute left-3.5 top-3.5 z-10">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-[#070b18]/75 px-3 py-1 font-mono text-[10px] font-medium text-cyan-200 backdrop-blur-md">
                {project.category}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="aurora-grid pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative z-10 flex items-center justify-between gap-2">
              <Badge variant="aurora">{project.category}</Badge>
              <Layers className="h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            </div>

            <div className="relative z-10 space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.workflow.slice(0, 3).map((step, i) => (
                  <span
                    key={step}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300/60 bg-white/75 px-2 py-0.5 font-mono text-[10px] text-slate-700 backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300"
                  >
                    <span className="text-blue-600 dark:text-cyan-400">0{i + 1}</span>
                    {step}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg font-bold text-slate-950 transition-colors group-hover:text-blue-600 sm:text-xl dark:text-white dark:group-hover:text-cyan-300">
          <Link href={`/projects/${project.slug}`} className="focus:outline-none">
            {project.name}
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          {project.shortDescription}
        </p>

        {/* Technology Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="default">
              {tech}
            </Badge>
          ))}
        </div>

        {/* Actions — only verified links rendered */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 transition-colors hover:text-violet-600 dark:text-cyan-400 dark:hover:text-blue-300"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200/90 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-slate-950 dark:border-slate-800 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-600 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-cyan-400"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
