import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects data", () => {
  it("contains only the four finished projects", () => {
    expect(projects).toHaveLength(4);
    expect(projects.map((project) => project.title)).toEqual([
      "Queue Management System",
      "Persona AI Chatbot",
      "Kanban Board",
      "Review Collector",
    ]);
  });

  it("has unique titles", () => {
    const titles = projects.map((project) => project.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("has complete, non-empty content", () => {
    for (const project of projects) {
      expect(project.title.trim()).not.toBe("");
      expect(project.summary.trim()).not.toBe("");
      expect(project.highlights.length).toBeGreaterThan(0);
      expect(project.highlights.every((item) => item.trim() !== "")).toBe(true);
      expect(project.stack.length).toBeGreaterThan(0);
      expect(project.year).toBeGreaterThan(2000);
    }
  });

  it("uses https links", () => {
    for (const project of projects) {
      expect(project.repoUrl).toMatch(/^https:\/\//);
      if (project.liveUrl) {
        expect(project.liveUrl).toMatch(/^https:\/\//);
      }
    }
  });

  it("features every current project on the landing page", () => {
    expect(projects.filter((project) => project.featured)).toHaveLength(4);
  });
});
