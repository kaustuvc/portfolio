import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { certifications, skillGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Skills — Kaustuv Chatterjee",
  description:
    "Languages, frontend and backend tools, and six completed certifications.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader
        title="Skills"
        description="The languages and tools I use, plus the courses behind them."
      />

      <section aria-labelledby="tools-heading" className="mt-12">
        <h2 id="tools-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Tools
        </h2>
        <div className="mt-6 space-y-6">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label={group.title}>
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge variant="outline" className="font-mono text-xs font-normal">
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="certifications-heading" className="mt-14 border-t pt-10">
        <h2 id="certifications-heading" className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Certifications
        </h2>
        <ul className="mt-6 space-y-4">
          {certifications.map((certification) => (
            <li key={certification.name}>
              <p className="text-sm font-medium">{certification.name}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">{certification.issuer}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
