'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Download, Mail, Sparkles } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons';
import { PROFILE } from '@/data/portfolio';

export function HomeHeroBanner() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-label="Hero"
      className="relative isolate flex min-h-[min(86svh,680px)] w-full items-center justify-center overflow-hidden bg-[#070b16] px-4 pb-20 pt-14 text-white sm:min-h-[600px] sm:px-6 sm:py-24 lg:min-h-[680px] lg:px-8"
    >
      {/* Full-Bleed Bespoke Human-Meets-AI Background Artwork */}
      <Image
        src="/images/hero-ai-bg.jpg"
        alt="Human hand reaching toward an AI robotic hand with a glowing neural spark"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center opacity-70 sm:opacity-75"
      />

      {/* Atmospheric Vignette & Extra Mobile Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#070b16]/35 sm:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070b16]/80 via-[#0b1224]/45 to-[#060913]/95"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_68%_54%_at_50%_48%,rgba(12,18,36,0.68)_0%,rgba(6,9,19,0.28)_62%,rgba(6,9,19,0.84)_100%)]"
      />

      {/* Subtle Tech Overlays (Desktop/Tablet Only so Mobile Stays Uncluttered) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-6xl opacity-55"
      >
        <span className="hidden font-mono text-xs tracking-[0.35em] text-slate-300/70 lg:absolute lg:left-[35%] lg:top-[24%] lg:block">
          &gt;&gt;&gt;&gt;&gt;
        </span>
        <span className="hidden font-mono text-xs tracking-[0.35em] text-slate-300/60 lg:absolute lg:bottom-[24%] lg:right-[22%] lg:block">
          &lt;&lt;&lt;&lt;&lt;
        </span>
        <svg
          viewBox="0 0 120 40"
          className="hidden h-8 w-28 text-slate-300/35 lg:absolute lg:left-[22%] lg:top-[25%] lg:block"
          fill="none"
        >
          <circle cx="8" cy="20" r="2.5" fill="currentColor" />
          <line x1="12" y1="20" x2="112" y2="20" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg
          viewBox="0 0 100 50"
          className="hidden h-10 w-24 text-slate-300/30 lg:absolute lg:right-[15%] lg:top-[24%] lg:block"
          fill="none"
        >
          <path d="M5 10H70L85 25V45" stroke="currentColor" strokeWidth="1" />
          <circle cx="85" cy="45" r="2.5" fill="currentColor" />
        </svg>
      </div>

      {/* Centered Hero Copy */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center"
      >
        <div className="mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full border border-violet-400/30 bg-[#0d1428]/75 px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-wider text-violet-200 backdrop-blur-md sm:mb-5 sm:gap-2 sm:px-4 sm:text-[11px]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
          <span className="truncate">
            {PROFILE.brand} · {PROFILE.role.toUpperCase()}
          </span>
        </div>

        <h1 className="w-full font-display text-3xl font-bold leading-[1.12] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-5xl md:text-6xl">
          <span className="block">{PROFILE.name} –</span>
          <span className="mt-1.5 block bg-gradient-to-r from-fuchsia-300 via-violet-300 to-sky-400 bg-clip-text text-transparent">
            AI Systems, GenAI &amp; ML Engineering
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-sm font-medium text-slate-200/95 drop-shadow sm:mt-5 sm:text-lg md:text-xl">
          {PROFILE.headline}
        </p>

        <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-300/85 sm:mt-3 sm:text-sm">
          LLMs, RAG pipelines, NLP, and production AI applications · Based in {PROFILE.location}
        </p>

        {/* Primary CTA Row — Full-width stack on phones, clean horizontal row on sm+ */}
        <div className="mt-7 flex w-full max-w-sm flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <Link
            href="/projects"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
          >
            <span>View Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="grid grid-cols-2 gap-2.5 sm:contents">
            <a
              href={PROFILE.cvUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-white/15 sm:px-5 sm:text-sm"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Download CV</span>
            </a>

            <Link
              href="/contact"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0b1120]/65 px-4 text-xs font-medium text-slate-100 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-[#0f172a]/80 sm:px-5 sm:text-sm"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Contact Me</span>
            </Link>
          </div>
        </div>

        {/* Verified Social Profiles */}
        <div className="mt-6 flex items-center gap-5 text-xs font-medium text-slate-300">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <span className="text-slate-600" aria-hidden="true">
            •
          </span>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>

      {/* Subtle Scroll Hint */}
      <a
        href="#home-stack"
        aria-label="Scroll to content"
        className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/15 bg-white/5 p-2 text-slate-300/80 backdrop-blur-sm transition-colors hover:border-violet-400/40 hover:text-white sm:bottom-5"
      >
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
