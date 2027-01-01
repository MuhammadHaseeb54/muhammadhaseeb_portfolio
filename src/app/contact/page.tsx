import type { Metadata } from 'next';
import { Download, Mail, MapPin } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import { ContactForm } from '@/components/ContactForm';
import { FadeIn } from '@/components/MotionPrimitives';
import { Badge } from '@/components/ui/badge';
import { buttonClasses } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PROFILE } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Muhammad Haseeb (HASEEB.AI) for AI / Machine Learning Engineering opportunities, Generative AI systems, and collaborations.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <FadeIn className="max-w-2xl space-y-4">
        <Badge variant="aurora">Get in Touch</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Let&apos;s Build <span className="aurora-gradient-text">Intelligent AI</span> Together
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Reach out for AI/ML engineering roles, GenAI &amp; RAG projects, or research
          collaborations.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7">
          <ContactForm />
        </FadeIn>

        <FadeIn delay={0.08} className="space-y-5 lg:col-span-5">
          <Card className="p-6 sm:p-7">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              Direct Channels
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Prefer connecting directly? Reach me through any of these verified profiles.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-400/40"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <p className="truncate font-medium text-slate-900 dark:text-white">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-400/40"
              >
                <GitHubIcon className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                    GitHub
                  </p>
                  <p className="truncate font-medium text-slate-900 dark:text-white">
                    github.com/MuhammadHaseeb54
                  </p>
                </div>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-cyan-400/40"
              >
                <LinkedInIcon className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </p>
                  <p className="truncate font-medium text-slate-900 dark:text-white">
                    linkedin.com/in/muhammad-haseeb54
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-900/60">
                <MapPin className="h-4 w-4 shrink-0 text-blue-600 dark:text-cyan-400" />
                <div>
                  <p className="font-mono text-[10px] uppercase text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="font-medium text-slate-900 dark:text-white">{PROFILE.city}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-slate-800">
              <a
                href={PROFILE.cvUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: 'outline', size: 'md', className: 'w-full' })}
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume / CV</span>
              </a>
            </div>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
