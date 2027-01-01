import type { Metadata } from 'next';
import { Award, Calendar, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { FadeIn } from '@/components/MotionPrimitives';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '@/data/portfolio';

export const metadata: Metadata = {
  title: 'Education & Certifications',
  description:
    'BS Artificial Intelligence at Superior University Lahore (CGPA 3.72), NVIDIA, Google, EC-Council, and Coursera certifications, and competition achievements.',
};

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <FadeIn className="max-w-2xl space-y-4">
        <Badge variant="aurora">Academic Foundation</Badge>
        <h1 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          Education &amp; <span className="aurora-gradient-text">Certifications</span>
        </h1>
        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Formal degree training in Artificial Intelligence complemented by verified technical
          certifications and competitive programming &amp; ICT participation.
        </p>
      </FadeIn>

      {/* Degree Card */}
      <FadeIn className="mt-12">
        <Card className="relative overflow-hidden p-7 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-violet-500/20 via-blue-500/15 to-cyan-400/20 blur-2xl"
          />
          <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold uppercase tracking-widest">
                  Undergraduate Degree
                </span>
              </div>
              <h2 className="mt-3 font-display text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                {EDUCATION.degree}
              </h2>
              <p className="mt-1 text-base font-medium text-slate-700 dark:text-slate-300">
                {EDUCATION.institution}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {EDUCATION.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {EDUCATION.location}
                </span>
              </div>
            </div>

            <div className="self-start rounded-2xl border border-blue-500/30 bg-gradient-to-br from-violet-500/10 via-blue-500/10 to-cyan-500/10 px-5 py-3 text-center">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700 dark:text-cyan-300">
                CGPA
              </p>
              <p className="font-display text-3xl font-bold text-slate-950 dark:text-white">
                {EDUCATION.cgpa}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-6 border-t border-slate-200/70 pt-5 dark:border-slate-800">
            <p className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Core Academic Focus
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {EDUCATION.focusAreas.map((area) => (
                <Badge key={area} variant="default">
                  {area}
                </Badge>
              ))}
            </div>
          </div>
        </Card>
      </FadeIn>

      {/* Certifications */}
      <section aria-label="Certifications" className="mt-14">
        <FadeIn className="mb-6 flex items-center gap-2.5">
          <Award className="h-5 w-5 text-blue-600 dark:text-cyan-400" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
            Certifications
          </h2>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <FadeIn key={cert.title} delay={idx * 0.05}>
              <Card className="flex h-full flex-col justify-between p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="aurora">{cert.issuer}</Badge>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {cert.year}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-950 dark:text-white">
                  {cert.title}
                </h3>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section aria-label="Achievements" className="mt-14">
        <FadeIn className="mb-6 flex items-center gap-2.5">
          <Trophy className="h-5 w-5 text-violet-600 dark:text-cyan-400" aria-hidden="true" />
          <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-white">
            Achievements &amp; Competitions
          </h2>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-3">
          {ACHIEVEMENTS.map((ach, idx) => (
            <FadeIn key={ach.title} delay={idx * 0.05}>
              <Card className="flex h-full flex-col justify-between p-6">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-cyan-400">
                  {ach.year}
                </span>
                <h3 className="mt-3 font-display text-base font-bold text-slate-950 dark:text-white">
                  {ach.title}
                </h3>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
