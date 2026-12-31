import type { Metadata } from "next";
import { GraduationCap, ShieldCheck } from "lucide-react";
import {
  EDITABLE_EXPERIENCE_SLOTS,
  SEMESTERS,
  SITE_PROFILE,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Education & Experience",
  description:
    "Verified B.Tech Computer Science & Engineering academic record (Semesters 1 to 4) at DEPSTAR, CHARUSAT for Smit Patel.",
};

export default function EducationPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <header className="border-b border-line pb-12">
        <h1 className="font-display text-[clamp(2.3rem,4.8vw,3.9rem)] leading-[1.04] font-medium tracking-[-0.035em] text-ink">
          Education & Experience
        </h1>

        <div className="mt-8 grid gap-6 rounded-[8px] border border-line bg-surface p-6 sm:grid-cols-[1.35fr_1fr] sm:p-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-accent">
              <GraduationCap className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              <span className="font-mono text-[12px] font-medium uppercase">
                {SITE_PROFILE.cohort}
              </span>
            </div>
            <h2 className="font-heading text-2xl text-ink sm:text-[28px]">
              {SITE_PROFILE.degree}
            </h2>
            <p className="text-[15px] text-ink-secondary">
              {SITE_PROFILE.university} · {SITE_PROFILE.universityFull}
            </p>
            <p className="inline-flex items-center gap-1.5 pt-2 text-[12px] text-ink-muted">
              <ShieldCheck className="h-4 w-4 text-accent" strokeWidth={1.6} aria-hidden="true" />
              Verified from official Semester 1 - 4 Statements of Grades (private IDs omitted).
            </p>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-5 tabular-nums sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
            <div>
              <dt className="font-mono text-[11px] text-ink-muted uppercase">CGPA</dt>
              <dd className="mt-1 font-heading text-3xl text-ink">{SITE_PROFILE.cgpa}</dd>
              <p className="font-mono text-[11px] text-ink-muted">of 10.0</p>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-ink-muted uppercase">Credits</dt>
              <dd className="mt-1 font-heading text-3xl text-ink">93</dd>
              <p className="font-mono text-[11px] text-ink-muted">of 93 earned</p>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-ink-muted uppercase">Backlogs</dt>
              <dd className="mt-1 font-heading text-3xl text-ink">{SITE_PROFILE.backlogs}</dd>
              <p className="font-mono text-[11px] text-ink-muted">all passed</p>
            </div>
          </dl>
        </div>
      </header>

      {/* Semester-by-semester record */}
      <section aria-labelledby="coursework-heading" className="py-14">
        <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="coursework-heading"
              className="font-display text-3xl font-normal tracking-tight text-ink"
            >
              Semester-by-Semester Coursework
            </h2>
            <p className="text-[14px] text-ink-secondary">
              Official course codes, credits, and aggregate grades across Semesters 1 to 4.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {SEMESTERS.map((sem) => (
            <div
              key={sem.semester}
              className="overflow-hidden rounded-[8px] border border-line bg-surface"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-elevated/55 px-5 py-4">
                <div>
                  <h3 className="font-heading text-2xl text-ink">
                    Semester {sem.semester}
                  </h3>
                  <p className="font-mono text-[12px] text-ink-muted">
                    {sem.term}
                    {sem.extraNote ? ` · ${sem.extraNote}` : ""}
                  </p>
                </div>

                <dl className="flex flex-wrap gap-6 tabular-nums">
                  <div>
                    <dt className="font-mono text-[10px] text-ink-muted uppercase">
                      Credits
                    </dt>
                    <dd className="font-mono text-[14px] font-medium text-ink">
                      {sem.creditsEarned}/{sem.creditsTotal}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-ink-muted uppercase">
                      SGPA
                    </dt>
                    <dd className="font-mono text-[14px] font-medium text-accent">
                      {sem.sgpa}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-ink-muted uppercase">
                      Cum. CGPA
                    </dt>
                    <dd className="font-mono text-[14px] font-medium text-ink">
                      {sem.cgpa}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-[14px]">
                  <thead className="border-b border-line font-mono text-[11px] text-ink-muted uppercase">
                    <tr>
                      <th scope="col" className="px-5 py-3 font-medium">
                        Code
                      </th>
                      <th scope="col" className="px-5 py-3 font-medium">
                        Course Name
                      </th>
                      <th scope="col" className="px-5 py-3 text-right font-medium">
                        Credits
                      </th>
                      <th scope="col" className="px-5 py-3 text-right font-medium">
                        Grade
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {sem.courses.map((course) => (
                      <tr key={course.code}>
                        <td className="px-5 py-3 font-mono text-[12px] text-ink-muted tabular-nums">
                          {course.code}
                        </td>
                        <td className="px-5 py-3 text-ink">{course.name}</td>
                        <td className="px-5 py-3 text-right font-mono text-[13px] text-ink-secondary tabular-nums">
                          {course.credits}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <span className="inline-flex min-w-[36px] justify-center rounded-[4px] border border-line bg-canvas px-2 py-0.5 font-mono text-[12px] font-medium text-ink">
                            {course.grade}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editable Experience Slots */}
      <section className="border-t border-line pt-14">
        <h2 className="font-display text-3xl font-normal tracking-tight text-ink">
          Experience, Leadership & Certifications
        </h2>
        <p className="mt-2 max-w-[62ch] text-[14px] text-ink-secondary">
          These sections are deliberately kept honest and editable rather than filled with placeholder achievements.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {EDITABLE_EXPERIENCE_SLOTS.map((slot) => (
            <div
              key={slot.title}
              className="rounded-[6px] border border-dashed border-line-strong bg-surface/60 p-5"
            >
              <h3 className="font-heading text-xl text-ink">{slot.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-secondary">
                {slot.note}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
