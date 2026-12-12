import { describe, expect, it } from "vitest";
import { education, experience } from "./experience";
import { certifications, skillGroups } from "./skills";

describe("experience data", () => {
  it("has at least one experience entry with complete fields", () => {
    expect(experience.length).toBeGreaterThan(0);

    for (const entry of experience) {
      expect(entry.role.trim()).not.toBe("");
      expect(entry.org.trim()).not.toBe("");
      expect(entry.period.trim()).not.toBe("");
      expect(entry.bullets.length).toBeGreaterThan(0);
      expect(entry.bullets.every((bullet) => bullet.trim() !== "")).toBe(true);
    }
  });

  it("describes the IEMHacks 3.0 participation", () => {
    expect(experience[0].role).toContain("IEMHacks 3.0");
    expect(experience[0].period).toBe("March 2025");
  });

  it("has complete education details", () => {
    expect(education.institution).toBe(
      "Institute of Engineering and Management, Kolkata",
    );
    expect(education.degree).toBe(
      "B.Tech in Computer Science and Engineering",
    );
    expect(education.period).toBe("August 2023 – May 2027");
    expect(education.cgpa).toBe("8.58");
    expect(education.coursework.length).toBeGreaterThan(0);
  });
});

describe("skills data", () => {
  it("has non-empty skill groups", () => {
    expect(skillGroups.length).toBeGreaterThan(0);

    for (const group of skillGroups) {
      expect(group.title.trim()).not.toBe("");
      expect(group.items.length).toBeGreaterThan(0);
      expect(group.items.every((item) => item.trim() !== "")).toBe(true);
    }
  });

  it("lists exactly the six certifications", () => {
    expect(certifications).toHaveLength(6);

    for (const certification of certifications) {
      expect(certification.name.trim()).not.toBe("");
      expect(certification.issuer.trim()).not.toBe("");
    }
  });
});
