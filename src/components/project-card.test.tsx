import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "./project-card";
import type { Project } from "@/data/projects";

const project: Project = {
  title: "Example Project",
  summary: "A short summary of the project.",
  highlights: ["First highlight.", "Second highlight."],
  stack: ["React", "TypeScript"],
  year: 2026,
  repoUrl: "https://github.com/example/example",
  liveUrl: "https://example.dev",
  featured: true,
};

describe("ProjectCard", () => {
  it("renders the title, summary, year, and stack", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("heading", { name: project.title })).toBeInTheDocument();
    expect(screen.getByText(project.summary)).toBeInTheDocument();
    expect(screen.getByText("2026")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("links to the repository and the live site", () => {
    render(<ProjectCard project={project} />);

    expect(
      screen.getByRole("link", { name: `${project.title} source on GitHub` }),
    ).toHaveAttribute("href", project.repoUrl);
    expect(
      screen.getByRole("link", { name: `${project.title} live site` }),
    ).toHaveAttribute("href", project.liveUrl);
  });

  it("omits the live link when there is no live URL", () => {
    render(<ProjectCard project={{ ...project, liveUrl: undefined }} />);

    expect(
      screen.queryByRole("link", { name: `${project.title} live site` }),
    ).not.toBeInTheDocument();
  });

  it("opens external links safely", () => {
    render(<ProjectCard project={project} />);

    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
      expect(link.getAttribute("rel")).toContain("noreferrer");
    }
  });

  it("shows highlights only in detailed mode", () => {
    const { rerender } = render(<ProjectCard project={project} />);
    expect(screen.queryByText("First highlight.")).not.toBeInTheDocument();

    rerender(<ProjectCard project={project} detailed />);
    expect(screen.getByText("First highlight.")).toBeInTheDocument();
    expect(screen.getByText("Second highlight.")).toBeInTheDocument();
  });

  it("renders the stack as a list of chips", () => {
    render(<ProjectCard project={project} />);

    const card = screen.getByRole("article");
    expect(within(card).getByText("React")).toBeInTheDocument();
  });
});
