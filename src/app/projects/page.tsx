import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectGrid } from "@/components/project-grid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Kaustuv Chatterjee",
  description:
    "Finished, deployed projects: a queue manager, a persona chatbot, a kanban board, and a review collector.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
      <PageHeader
        title="Projects"
        description="Finished, deployed work. Each card links to the source and a live build."
      />
      <ProjectGrid projects={projects} detailed className="mt-10" />
    </div>
  );
}
