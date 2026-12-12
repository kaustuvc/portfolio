import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

type ProjectGridProps = {
  projects: Project[];
  detailed?: boolean;
  className?: string;
};

export function ProjectGrid({
  projects,
  detailed = false,
  className,
}: ProjectGridProps) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {projects.map((project) => (
        <ProjectCard
          key={project.title}
          project={project}
          detailed={detailed}
        />
      ))}
    </div>
  );
}
