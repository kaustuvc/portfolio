import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectGrid } from "@/components/project-grid";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Kaustuv Chatterjee — Software Developer",
  description: profile.summary,
};

const heroLinks = [
  { href: profile.links.github, label: "GitHub" },
  { href: profile.links.linkedin, label: "LinkedIn" },
] as const;

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
      <section className="py-16 sm:py-24" aria-labelledby="hero-heading">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {profile.role}
        </p>
        <h1
          id="hero-heading"
          className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl"
        >
          {profile.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {profile.summary}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden="true" />
            {profile.location}
          </span>
          <span aria-hidden="true" className="hidden size-1 rounded-full bg-border sm:block" />
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
            {profile.availability}
          </span>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild className="min-h-11 px-4">
            <Link href="/contact?intent=resume">Request résumé</Link>
          </Button>
          <Button asChild variant="outline" className="min-h-11 px-4">
            <Link href="/contact">Contact</Link>
          </Button>
          {heroLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${link.label} profile (opens in a new tab)`}
              className="inline-flex min-h-11 items-center gap-1 px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="work-heading"
        className="scroll-mt-20 border-t py-14 sm:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <h2
            id="work-heading"
            className="text-xl font-semibold tracking-tight sm:text-2xl"
          >
            Selected work
          </h2>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            All projects
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Finished, deployed projects. Each links to its source and live site.
        </p>
        <ProjectGrid projects={featured} className="mt-6" />
      </section>
    </div>
  );
}
