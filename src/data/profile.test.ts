import { describe, expect, it } from "vitest";
import { profile } from "./profile";

describe("profile data", () => {
  it("carries the approved identity copy", () => {
    expect(profile.name).toBe("Kaustuv Chatterjee");
    expect(profile.role).toBe("Software Developer");
    expect(profile.summary).toBe(
      "Final-year B.Tech CSE student at IEM Kolkata. I build responsive full-stack web applications with React, Node, and Java.",
    );
    expect(profile.location).toBe("Kolkata, India");
    expect(profile.availability).toBe("Open to software roles");
  });

  it("uses https profile links", () => {
    expect(profile.links.github).toBe("https://github.com/kaustuvc");
    expect(profile.links.linkedin).toBe(
      "https://www.linkedin.com/in/kaustuvchatterjee",
    );
  });

  it("never carries a public email or phone", () => {
    expect(profile).not.toHaveProperty("email");
    expect(profile).not.toHaveProperty("phone");
  });
});
