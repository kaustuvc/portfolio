export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  bullets: string[];
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  cgpa: string;
  coursework: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "IEMHacks 3.0 — Hackathon Participant",
    org: "Institute of Engineering and Management, Kolkata",
    period: "March 2025",
    bullets: [
      "Worked in a four-person team to build an emergency medical response dashboard.",
      "Implemented real-time UI states and hospital-list flows in vanilla JavaScript.",
    ],
  },
];

export const education: Education = {
  institution: "Institute of Engineering and Management, Kolkata",
  degree: "B.Tech in Computer Science and Engineering",
  period: "August 2023 – May 2027",
  cgpa: "8.58",
  coursework: [
    "Object-Oriented Programming",
    "Data Structures and Algorithms",
    "Database Management Systems",
    "Operating Systems",
  ],
};
