export type Profile = {
  name: string;
  role: string;
  summary: string;
  location: string;
  availability: string;
  links: {
    github: string;
    linkedin: string;
  };
};

export const profile: Profile = {
  name: "Kaustuv Chatterjee",
  role: "Software Developer",
  summary:
    "Final-year B.Tech CSE student at IEM Kolkata. I build responsive full-stack web applications with React, Node, and Java.",
  location: "Kolkata, India",
  availability: "Open to software roles",
  links: {
    github: "https://github.com/kaustuvc",
    linkedin: "https://www.linkedin.com/in/kaustuvchatterjee",
  },
};
