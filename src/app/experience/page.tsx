import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { education, experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience — Kaustuv Chatterjee",
  description:
    "Hackathon experience and B.Tech Computer Science education at IEM Kolkata.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader
        title="Experience"
        description="Team projects, applied coursework, and the education behind them."
      />

      <section aria-labelledby="experience-heading" className="mt-12">
        <h2 id="experience-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Experience
        </h2>
        <div className="mt-6 space-y-8">
          {experience.map((entry) => (
            <article key={`${entry.role}-${entry.period}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold">{entry.role}</h3>
                <p className="font-mono text-xs text-muted-foreground">{entry.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{entry.org}</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-foreground/30" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="education-heading" className="mt-14 border-t pt-10">
        <h2 id="education-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Education
        </h2>
        <article className="mt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-base font-semibold">{education.degree}</h3>
            <p className="font-mono text-xs text-muted-foreground">{education.period}</p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{education.institution}</p>
          <p className="mt-2 text-sm text-muted-foreground">CGPA {education.cgpa}</p>
          <p className="mt-4 text-sm font-medium">Relevant coursework</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {education.coursework.join(" · ")}
          </p>
        </article>
      </section>
    </div>
  );
}
