export type SkillGroup = {
  title: string;
  items: string[];
};

export type Certification = {
  name: string;
  issuer: string;
};

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["Java", "JavaScript", "TypeScript", "Python", "SQL"] },
  { title: "Frontend", items: ["React", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js"] },
  { title: "Tools", items: ["Git", "VS Code", "Vite", "Streamlit"] },
];

export const certifications: Certification[] = [
  { name: "Classical Cryptosystems and Core Concepts", issuer: "University of Colorado" },
  { name: "Cyber Security Fundamentals", issuer: "University of London" },
  { name: "Information Theory", issuer: "The Chinese University of Hong Kong" },
  { name: "Advanced System Security Topics", issuer: "University of Colorado" },
  { name: "Enhancing Soft Skills and Personality", issuer: "IIT Kanpur" },
  { name: "Python for Data Science", issuer: "IIT Madras" },
];
