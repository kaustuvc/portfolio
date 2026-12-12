import { ArrowUpRight, Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  detailed?: boolean;
};

export function ProjectCard({ project, detailed = false }: ProjectCardProps) {
  return (
    <Card
      role="article"
      className="flex h-full flex-col transition-colors hover:ring-foreground/25"
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <CardTitle
            role="heading"
            aria-level={detailed ? 2 : 3}
            className="text-base font-semibold leading-snug"
          >
            {project.title}
          </CardTitle>
          <span className="shrink-0 font-mono text-xs text-muted-foreground">
            {project.year}
          </span>
        </div>
        <ul className="flex flex-wrap gap-1.5 pt-2" aria-label="Tech stack">
          {project.stack.map((item) => (
            <li key={item}>
              <Badge variant="outline" className="font-mono text-[11px] font-normal">
                {item}
              </Badge>
            </li>
          ))}
        </ul>
      </CardHeader>

      <CardContent className="flex-1 pt-0">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        {detailed && project.highlights.length > 0 ? (
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-foreground/30" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </CardContent>

      <CardFooter className="mt-auto gap-5">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} source on GitHub`}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <Code2 className="size-4" aria-hidden="true" />
          Code
        </a>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} live site`}
            className={cn(
              "inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
            )}
          >
            <ArrowUpRight className="size-4" aria-hidden="true" />
            Live
          </a>
        ) : null}
      </CardFooter>
    </Card>
  );
}
