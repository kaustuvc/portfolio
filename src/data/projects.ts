export type Project = {
  title: string;
  summary: string;
  highlights: string[];
  stack: string[];
  year: number;
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Queue Management System",
    summary:
      "A queue manager with a full CRUD flow: issue tickets, move them through waiting, serving, and completed, then clear the queue.",
    highlights: [
      "Built the queue with React components and hooks, extracting reusable ticket cards to remove duplicated UI.",
      "Deployed on Vercel and exercised the flow with 20+ simulated queue entries.",
    ],
    stack: ["React", "Vite", "CSS"],
    year: 2025,
    repoUrl: "https://github.com/kaustuvc/queue-management-system",
    liveUrl: "https://queue-management-system-alpha.vercel.app",
    featured: true,
  },
  {
    title: "Persona AI Chatbot",
    summary:
      "A persona-driven chatbot steered by a system prompt, handling multi-turn conversation.",
    highlights: [
      "Engineered a persona and response rules in the system prompt for consistent replies.",
      "Integrated the GROQ API and wrapped the chat in a Streamlit interface.",
    ],
    stack: ["Python", "Streamlit", "GROQ"],
    year: 2025,
    repoUrl: "https://github.com/kaustuvc/persona-ai-chatbot",
    liveUrl: "https://persona-ai-chatbot-kaustuvc.streamlit.app/",
    featured: true,
  },
  {
    title: "Kanban Board",
    summary:
      "A Trello-style board with drag-and-drop tasks, dynamic boards, dark/light themes, and localStorage persistence.",
    highlights: [
      "Implemented create, edit, delete, drag-and-drop, and drag sorting in vanilla JavaScript.",
      "Persisted boards, tasks, and theme in localStorage so state survives reloads.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    repoUrl: "https://github.com/kaustuvc/Kanban-Board",
    liveUrl: "https://kaustuvc.github.io/Kanban-Board/",
    featured: true,
  },
  {
    title: "Review Collector",
    summary:
      "A client-side review collector that captures a name, star rating, and review, then renders it instantly.",
    highlights: [
      "Built the five-star rating control and required-field validation in vanilla JavaScript.",
      "Rendered submitted reviews into the page immediately; no backend or persistence.",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    year: 2025,
    repoUrl: "https://github.com/kaustuvc/review-collector",
    liveUrl: "https://kaustuvc.github.io/review-collector/",
    featured: true,
  },
];
