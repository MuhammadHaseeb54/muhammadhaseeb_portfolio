import Link from 'next/link';
import { Download, Mail, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import { PROFILE } from '@/data/portfolio';

const FOOTER_ROUTES = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/skills', label: 'Skills' },
  { href: '/experience', label: 'Experience' },
  { href: '/education', label: 'Education' },
  { href: '/contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white/60 backdrop-blur-md sm:mt-24 dark:border-slate-800/80 dark:bg-[#080d1a]/70">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pb-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-lg font-bold text-slate-950 dark:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 via-blue-600 to-cyan-500 text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>
                HASEEB<span className="aurora-gradient-text">.AI</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {PROFILE.name} — {PROFILE.role} based in {PROFILE.location}. Focused on Generative
              AI, LLMs, RAG, NLP, and AI-powered applications.
            </p>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Navigation
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_ROUTES.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="text-slate-600 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Connect
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                <LinkedInIcon className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
              <a
                href={PROFILE.cvUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-slate-950 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-cyan-400/40 dark:hover:text-white"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row dark:border-slate-800/80 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {PROFILE.name} ({PROFILE.brand}). All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with Next.js, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
