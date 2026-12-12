import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About — Kaustuv Chatterjee",
  description:
    "A short background: final-year Computer Science student building full-stack web applications.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader
        title="About"
        description="A little context beyond the project cards."
      />

      <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-muted-foreground">
        <p>
          I&apos;m a final-year B.Tech Computer Science student at IEM Kolkata,
          graduating in 2027. I like interfaces that stay out of the way:
          responsive layouts, clear states, and no unnecessary steps.
        </p>
        <p>
          My work so far spans React frontends, Node and Express backends, and
          vanilla JavaScript projects. I&apos;m looking for software engineering
          roles where I can keep shipping and learning.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button asChild variant="outline" className="min-h-11 px-4">
          <Link href="/contact">Contact</Link>
        </Button>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile (opens in a new tab)"
          className="inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          GitHub
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn profile (opens in a new tab)"
          className="inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          LinkedIn
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
