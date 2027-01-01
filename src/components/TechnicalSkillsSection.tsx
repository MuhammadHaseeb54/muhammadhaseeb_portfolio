import * as React from 'react';
import {
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Server,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/portfolio';
import { cn } from '@/lib/utils';
import { FadeIn } from './MotionPrimitives';

function SkillIcon({ name }: { name: string }) {
  switch (name) {
    case 'Python':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.8 3.9 7.8 3.9l.01 2h4.2v.6H6.1S3.3 6.2 3.3 10.7s2.4 4.3 2.4 4.3h1.4v-2.1s-.08-2.4 2.4-2.4h4.1s2.3.04 2.3-2.2V4.5S16.3 2 11.9 2Zm-2.3 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.1-1.9 4.1-1.9l-.01-2h-4.2v-.6h5.9s2.8.3 2.8-4.2-2.4-4.3-2.4-4.3h-1.4v2.1s.08 2.4-2.4 2.4h-4.1s-2.3-.04-2.3 2.2v3.8S7.7 22 12.1 22Zm2.3-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case 'SQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="#38BDF8" strokeWidth="1.8" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" stroke="#0EA5E9" strokeWidth="1.8" />
        </svg>
      );
    case 'NLP':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4.5 3.5V16A2.5 2.5 0 0 1 4 13.5v-7Z"
            stroke="#A78BFA"
            strokeWidth="1.8"
          />
          <path d="M8 9h8M8 12h5" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'Generative AI':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1L12 3Z"
            fill="#C084FC"
          />
          <circle cx="18.5" cy="5.5" r="1.5" fill="#22D3EE" />
        </svg>
      );
    case 'LLMs':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="6" cy="7" r="2.2" fill="#38BDF8" />
          <circle cx="18" cy="7" r="2.2" fill="#818CF8" />
          <circle cx="12" cy="12" r="2.6" fill="#34D399" />
          <circle cx="6" cy="17" r="2.2" fill="#A78BFA" />
          <circle cx="18" cy="17" r="2.2" fill="#22D3EE" />
          <path
            d="M8 8.2L10.2 10.4M16 8.2L13.8 10.4M8 15.8L10.2 13.6M16 15.8L13.8 13.6"
            stroke="#94A3B8"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'RAG':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="5.5" stroke="#34D399" strokeWidth="1.9" />
          <path d="M14.8 14.8L20 20" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
          <circle cx="10.5" cy="10.5" r="1.8" fill="#38BDF8" />
        </svg>
      );
    case 'Scikit-learn':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="10" cy="13" r="6" fill="#F7931E" fillOpacity="0.9" />
          <circle cx="16" cy="9" r="4" fill="#3499CD" fillOpacity="0.9" />
        </svg>
      );
    case 'Pandas':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <rect x="6" y="4" width="2.8" height="7" rx="1" fill="#818CF8" />
          <rect x="6" y="13" width="2.8" height="7" rx="1" fill="#F472B6" />
          <rect x="11" y="7" width="2.8" height="10" rx="1" fill="#6366F1" />
          <rect x="16" y="4" width="2.8" height="7" rx="1" fill="#38BDF8" />
          <rect x="16" y="13" width="2.8" height="7" rx="1" fill="#818CF8" />
        </svg>
      );
    case 'NumPy':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" fill="#4DABCF" fillOpacity="0.22" stroke="#4DABCF" strokeWidth="1.7" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" stroke="#38BDF8" strokeWidth="1.6" />
        </svg>
      );
    case 'Matplotlib':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M12 12L17 7.5A8 8 0 0 1 19.5 14L12 12Z" fill="#FB923C" />
          <path d="M12 12L7 17A8 8 0 0 1 4.5 10L12 12Z" fill="#34D399" />
        </svg>
      );
    case 'Seaborn':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M3 16c3-7 5-9 9-4s6-2 9-6" stroke="#2DD4BF" strokeWidth="2" strokeLinecap="round" />
          <path d="M3 19c3-4 6-6 9-2s6-1 9-4" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'FastAPI':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#05998B" />
          <path d="M13 6.5L8.2 13h3.6l-.8 4.5L15.8 11h-3.6l.8-4.5Z" fill="#FFFFFF" />
        </svg>
      );
    case 'Flask':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M9 4h6M10 4v5.2L5.8 17a2 2 0 0 0 1.7 3h9a2 2 0 0 0 1.7-3L14 9.2V4"
            stroke="#94A3B8"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8.5 15h7" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'REST APIs':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M14 5l-4 14" stroke="#60A5FA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="3" fill="#336791" />
          <path d="M5.5 6.5v10c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3v-10" stroke="#60A5FA" strokeWidth="1.7" />
          <path d="M5.5 11.5c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3" stroke="#60A5FA" strokeWidth="1.5" />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M4 15c2-6 6-9 10-9 2.5 0 4.5 1.2 6 3-2.5 0-4.2 1-5 2.5 1.5.5 2.8 1.5 3.5 3-3-.5-5.5 0-8 2.5-1.8-1.2-4-1.8-6.5-2Z" fill="#00758F" stroke="#F29111" strokeWidth="1.3" />
        </svg>
      );
    case 'FAISS':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="2.2" fill="#8B5CF6" />
          <circle cx="17" cy="7" r="2.2" fill="#06B6D4" />
          <circle cx="7" cy="17" r="2.2" fill="#3B82F6" />
          <circle cx="17" cy="17" r="2.2" fill="#34D399" />
          <path d="M9.2 7h5.6M7 9.2v5.6M17 9.2v5.6M9.2 17h5.6" stroke="#64748B" strokeWidth="1.4" />
        </svg>
      );
    case 'Vector Databases':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M12 4l7 3.8-7 3.8-7-3.8L12 4Z" fill="#22D3EE" fillOpacity="0.85" />
          <path d="M5 12l7 3.8 7-3.8" stroke="#818CF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 16.2L12 20l7-3.8" stroke="#3B82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <rect x="6" y="9" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="9" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="13.2" y="9" width="3" height="2.6" rx="0.4" fill="#2496ED" />
          <rect x="9.6" y="5.8" width="3" height="2.6" rx="0.4" fill="#38BDF8" />
          <path d="M3.5 13h15.5c.8 0 1.6-.4 2-1.1-.4 3.7-3.1 6.6-7.6 6.6-5.2 0-8.9-2.1-9.9-5.5Z" fill="#2496ED" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <rect x="5" y="5" width="14" height="14" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="9" r="1.4" fill="#FFF" />
          <circle cx="12" cy="15" r="1.4" fill="#FFF" />
          <circle cx="15" cy="12" r="1.4" fill="#FFF" />
          <path d="M12 10.4v3.2M13 10l1.2 1.2" stroke="#FFF" strokeWidth="1.2" />
        </svg>
      );
    case 'Jupyter Notebook':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8" ry="3.2" stroke="#F37626" strokeWidth="1.9" />
          <circle cx="16.8" cy="6.2" r="1.5" fill="#94A3B8" />
          <circle cx="7.2" cy="17.8" r="1.3" fill="#94A3B8" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
          <path d="M16.5 3.5L20 5.2v13.6l-3.5 1.7-9.2-8.5 9.2-8.5Z" fill="#007ACC" />
          <path d="M4.5 9l3.3 3-3.3 3L3 13.8l2-1.8-2-1.8L4.5 9Z" fill="#38BDF8" />
        </svg>
      );
    default:
      return <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-400" aria-hidden="true" />;
  }
}

const CATEGORY_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    iconColor: string;
    hoverBorder: string;
  }
> = {
  Programming: {
    icon: Code2,
    iconColor: 'text-pink-500 dark:text-pink-400',
    hoverBorder: 'hover:border-pink-400/45 dark:hover:border-pink-400/40',
  },
  'AI & Generative AI': {
    icon: BrainCircuit,
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    hoverBorder: 'hover:border-emerald-500/45 dark:hover:border-emerald-400/45',
  },
  'Data Analysis': {
    icon: BarChart3,
    iconColor: 'text-amber-600 dark:text-amber-400',
    hoverBorder: 'hover:border-amber-500/45 dark:hover:border-amber-400/40',
  },
  'Frameworks & APIs': {
    icon: Server,
    iconColor: 'text-cyan-600 dark:text-cyan-400',
    hoverBorder: 'hover:border-cyan-500/45 dark:hover:border-cyan-400/45',
  },
  Databases: {
    icon: Database,
    iconColor: 'text-violet-600 dark:text-violet-400',
    hoverBorder: 'hover:border-violet-500/45 dark:hover:border-violet-400/45',
  },
  Tools: {
    icon: Wrench,
    iconColor: 'text-blue-600 dark:text-blue-400',
    hoverBorder: 'hover:border-blue-500/45 dark:hover:border-blue-400/45',
  },
};

export function TechnicalSkillsSection({
  asPageHeading = false,
  className,
}: {
  asPageHeading?: boolean;
  className?: string;
}) {
  const HeadingTag = asPageHeading ? 'h1' : 'h2';

  return (
    <section aria-label="Technical Skills" className={cn('py-12 sm:py-20', className)}>
      {/* Centered Heading + Gradient Underline + Subtitle (Matching Template) */}
      <FadeIn className="mx-auto max-w-2xl px-1 text-center">
        <HeadingTag className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
          Technical{' '}
          <span className="bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 bg-clip-text text-transparent dark:from-emerald-400 dark:via-cyan-400 dark:to-blue-400">
            Skills
          </span>
        </HeadingTag>

        <div
          aria-hidden="true"
          className="mx-auto mt-3.5 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500"
        />

        <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
          I&apos;ve gained proficiency across AI, machine learning, data analysis, and backend
          engineering. Here are the key tools and frameworks I use to build intelligent systems.
        </p>
      </FadeIn>

      {/* 2-Column Category Cards Grid with Icon-Badged Pills */}
      <div className="mt-9 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category, idx) => {
          const meta = CATEGORY_META[category.title] ?? {
            icon: Code2,
            iconColor: 'text-cyan-400',
            hoverBorder: 'hover:border-cyan-400/40',
          };
          const CategoryIcon = meta.icon;

          return (
            <FadeIn key={category.title} delay={idx * 0.05}>
              <div
                className={cn(
                  'group h-full rounded-2xl border border-slate-200/90 bg-white/80 p-5 shadow-sm shadow-slate-900/5 backdrop-blur-md transition-all duration-300 sm:p-7 dark:border-slate-800/90 dark:bg-[#0f1626]/75 dark:shadow-black/30',
                  meta.hoverBorder
                )}
              >
                {/* Category Header */}
                <div className="flex items-center gap-2.5">
                  <CategoryIcon className={cn('h-5 w-5 shrink-0', meta.iconColor)} aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-slate-950 sm:text-lg dark:text-slate-100">
                    {category.title}
                  </h3>
                </div>

                {/* Icon + Label Pills */}
                <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-[11.5px] font-medium text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:bg-white hover:shadow-sm sm:gap-2 sm:px-3.5 sm:py-2 sm:text-xs dark:border-slate-700/80 dark:bg-[#172033]/90 dark:text-slate-200 dark:hover:border-cyan-400/45 dark:hover:bg-[#1c2840]"
                    >
                      <SkillIcon name={skill} />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
