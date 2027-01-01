import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Download,
  GraduationCap,
  Mail,
} from 'lucide-react';
import { HomeHeroBanner } from '@/components/HomeHeroBanner';
import { FadeIn } from '@/components/MotionPrimitives';
import { ProjectCard } from '@/components/ProjectCard';
import { TechnicalSkillsSection } from '@/components/TechnicalSkillsSection';
import { buttonClasses } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TECH_STACK_STRIP,
} from '@/data/portfolio';
import { cn } from '@/lib/utils';

export default function HomePage() {
  return (
    <>
      {/* 1. FULL-BLEED CINEMATIC AI HERO BANNER */}
      <HomeHeroBanner />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* 2. TECHNOLOGY STACK STRIP */}
        <section
          id="home-stack"
          aria-label="Core technology stack"
          className="border-b border-slate-200/80 py-8 dark:border-slate-800/80"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="shrink-0 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK_STRIP.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 shadow-xs dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL SKILLS (Template Icon-Pill Cards) */}
        <TechnicalSkillsSection />

        {/* 4. FEATURED PROJECTS BENTO / GRID */}
        <section aria-label="Featured projects" className="py-12 sm:py-16">
          <FadeIn className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                Featured Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 sm:text-4xl dark:text-white">
                AI &amp; Full-Stack Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition-colors hover:text-violet-600 dark:text-cyan-400 dark:hover:text-blue-300"
            >
              <span>Explore all projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeIn>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {PROJECTS.map((project, index) => (
              <FadeIn
                key={project.slug}
                delay={index * 0.05}
                className={cn(
                  project.featuredSpan === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5',
                  index === 2 && 'lg:col-span-6',
                  index === 3 && 'lg:col-span-6'
                )}
              >
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        </section>

        {/* 5. ABOUT PREVIEW (WITH REAL PROFILE PORTRAIT) + EXPERIENCE PREVIEW */}
        <section aria-label="About and Experience overview" className="py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* About Preview with Portrait */}
            <FadeIn className="lg:col-span-5">
              <Card className="flex h-full flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-violet-500/30 bg-slate-100 dark:bg-slate-900">
                      <Image
                        src={PROFILE.portrait}
                        alt={`${PROFILE.name}, ${PROFILE.role}`}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                        About Me
                      </p>
                      <h2 className="mt-0.5 font-display text-xl font-bold text-slate-950 dark:text-white">
                        {PROFILE.name}
                      </h2>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {PROFILE.role} · {PROFILE.location}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {PROFILE.aboutSummary}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {PROFILE.aboutInterests.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600 dark:text-cyan-400 dark:hover:text-blue-300"
                  >
                    <span>Read full About page</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </FadeIn>

            {/* Experience Preview */}
            <FadeIn delay={0.08} className="lg:col-span-7">
              <Card className="flex h-full flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                        Experience
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                        Professional Background
                      </h2>
                    </div>
                    <Briefcase
                      className="h-5 w-5 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="mt-6 space-y-5">
                    {EXPERIENCE.map((exp) => (
                      <div
                        key={exp.company}
                        className="rounded-xl border border-slate-200/70 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                            {exp.role}{' '}
                            <span className="font-normal text-slate-500 dark:text-slate-400">
                              — {exp.company}
                            </span>
                          </h3>
                          <span className="font-mono text-xs text-blue-600 dark:text-cyan-400">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 border-t border-slate-200/70 pt-5 dark:border-slate-800">
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600 dark:text-cyan-400 dark:hover:text-blue-300"
                  >
                    <span>View full experience</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            </FadeIn>
          </div>
        </section>

        {/* 6. EDUCATION & CERTIFICATIONS PREVIEW */}
        <section aria-label="Education and Certifications overview" className="py-10">
          <FadeIn>
            <Card className="p-5 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                    Academic &amp; Credentials
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                    Education &amp; Certifications
                  </h2>
                </div>
                <Link
                  href="/education"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-violet-600 dark:text-cyan-400 dark:hover:text-blue-300"
                >
                  <span>View all credentials</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-7 grid gap-6 lg:grid-cols-12">
                <div className="rounded-xl border border-blue-500/20 bg-gradient-to-br from-violet-500/10 via-blue-500/5 to-cyan-500/10 p-5 lg:col-span-5">
                  <div className="flex items-center gap-2 text-blue-700 dark:text-cyan-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold uppercase">
                      {EDUCATION.period}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950 dark:text-white">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    {EDUCATION.institution}
                  </p>
                  <div className="mt-4 inline-flex items-center rounded-lg bg-white/85 px-3 py-1.5 font-mono text-xs font-semibold text-slate-900 dark:bg-slate-900/90 dark:text-cyan-300">
                    CGPA: {EDUCATION.cgpa}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                  {CERTIFICATIONS.map((cert) => (
                    <div
                      key={cert.title}
                      className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <Award
                          className="h-4 w-4 text-violet-600 dark:text-cyan-400"
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {cert.year}
                        </span>
                      </div>
                      <div className="mt-3">
                        <p className="font-display text-sm font-bold text-slate-950 dark:text-white">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </FadeIn>
        </section>

        {/* 7. CONTACT CTA */}
        <section aria-label="Contact call to action" className="pt-12">
          <FadeIn>
            <div className="relative overflow-hidden rounded-3xl border border-blue-500/25 bg-gradient-to-br from-slate-900 via-[#0d152c] to-slate-950 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-violet-600/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
              />
              <div className="relative z-10 mx-auto max-w-2xl space-y-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                  Let&apos;s Connect
                </p>
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
                  Looking for an AI / ML Engineer?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                  I&apos;m open to AI/ML engineering roles, GenAI product teams, and technical
                  collaborations. Let&apos;s talk about what you&apos;re building.
                </p>
                <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    href="/contact"
                    className={buttonClasses({ variant: 'primary', size: 'lg', className: 'w-full sm:w-auto' })}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Get in Touch</span>
                  </Link>
                  <a
                    href={PROFILE.cvUrl}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 text-sm font-medium text-white transition-colors hover:border-cyan-400/50 hover:bg-slate-800 sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>
      </div>
    </>
  );
}
