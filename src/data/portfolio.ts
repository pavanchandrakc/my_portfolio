// =====================================================================
// PORTFOLIO DATA — Pavan Chandra K C
// =====================================================================

export const personalInfo = {
  name: "Pavan Chandra K C",
  title: "AI/ML & Backend Developer",
  tagline: "Crafting LLM-powered agents, MCP integrations, and resilient backend services with Python, FastAPI, PostgreSQL & AWS.",
  bio: "Computer Science (AI&ML) graduate skilled in Python, machine learning, and backend development with Node.js, PostgreSQL, and AWS. I build agentic AI systems using LLMs, prompt engineering, and Model Context Protocol (MCP), focusing on scalable, data-driven engineering.",
  email: "pavanchandra2599@gmail.com",
  phone: "+91 6366296702",
  location: "Bengaluru, India",
  github: "https://github.com/pavanchandrakc",
  linkedin: "https://www.linkedin.com/in/pavanchandra-k-c",
  resumeUrl: "https://drive.google.com/file/d/1n6zXXkpn-YF38O8apUKf27cWTADOJp4R/view?usp=drive_link",
  avatarUrl: "https://avatars.githubusercontent.com/u/pavanchandrakc?v=4",
};

export const skills = [
  // Languages & Frontend
  { name: "Python", category: "Language", icon: "code" },
  { name: "JavaScript", category: "Language", icon: "zap" },
  { name: "React.js", category: "Frontend", icon: "atom" },

  // AI/ML & Agentic AI
  { name: "Machine Learning", category: "AI / ML", icon: "bot" },
  { name: "LLM Agents", category: "AI / ML", icon: "brain" },
  { name: "Prompt Engineering", category: "AI / ML", icon: "sparkles" },
  { name: "Agentic AI Workflows", category: "AI / ML", icon: "workflow" },
  { name: "Model Context Protocol (MCP)", category: "AI / ML", icon: "plug" },
  { name: "LLM Evaluation", category: "AI / ML", icon: "bar-chart" },

  // Backend & APIs
  { name: "FastAPI", category: "Backend", icon: "rocket" },
  { name: "Node.js", category: "Backend", icon: "server" },
  { name: "REST APIs", category: "Backend", icon: "link" },

  // Databases
  { name: "PostgreSQL", category: "Database", icon: "database" },

  // Cloud & DevOps
  { name: "AWS (S3, IAM)", category: "Cloud & DevOps", icon: "cloud" },
  { name: "Containerization", category: "Cloud & DevOps", icon: "container" },

  // Tools & Practices
  { name: "Git", category: "Tools", icon: "git-branch" },
  { name: "Log & DB Debugging", category: "Tools", icon: "search" },
];

export const skillCategories = [
  "AI / ML",
  "Backend",
  "Language",
  "Frontend",
  "Database",
  "Cloud & DevOps",
  "Tools",
];

export const projects = [
  {
    id: 1,
    title: "Leave Management MCP Server",
    description:
      "Built an MCP server that lets AI assistants handle HR leave workflows: approving or rejecting requests, checking balances, viewing the team calendar, and managing leave types and holidays.",
    tech: ["Python", "FastAPI", "Model Context Protocol (MCP)"],
    github: "https://github.com/pavanchandrakc",
    live: "",
    image: "",
    featured: true,
    category: "AI / ML",
    highlights: ["HR leave workflows", "MCP tool integration", "FastAPI backend"],
  },
  {
    id: 2,
    title: "Soundscape AI",
    description:
      "Designed an AI-driven application for intelligent sound recognition and transformation using machine learning frameworks.",
    tech: ["Python", "Machine Learning"],
    github: "https://github.com/pavanchandrakc/soundscape-ai",
    live: "",
    image: "",
    featured: true,
    category: "AI / ML",
    highlights: ["Sound recognition", "Audio transformation", "ML-driven pipeline"],
  },
  {
    id: 3,
    title: "Weather Prediction System",
    description:
      "Developed a web app using machine learning models for weather forecasts and rain prediction.",
    tech: ["Python", "ML Libraries", "Web Technologies"],
    github: "https://github.com/pavanchandrakc",
    live: "",
    image: "",
    featured: false,
    category: "Full Stack",
    highlights: ["Weather forecasting", "Rain prediction", "ML web app"],
  },
];

export const experience = [
  {
    role: "Technology Intern",
    company: "Eli Lilly and Company",
    location: "Bangalore",
    duration: "Aug 2026 – Present",
    points: [
      "Built and extended an LLM-based agent using Python and FastAPI, applying prompt engineering and agentic AI workflows.",
      "Designed PostgreSQL persistence and queried database schemas to support workflow automation and debugging.",
      "Used AWS S3 for file exchange between the agent and backend services.",
      "Used service logs and an LLM evaluation harness to debug defects and test response quality.",
    ],
    tech: ["Python", "FastAPI", "LLMs", "PostgreSQL", "AWS S3", "Agentic AI"],
  },
  {
    role: "Full-Stack Development Intern",
    company: "Techcanopy Software Labs Pvt. Ltd.",
    location: "Bengaluru",
    duration: "Nov 2025 – May 2026",
    points: [
      "Contributed to the design and development of full-stack applications across frontend and backend.",
      "Applied modern practices in React.js, Node.js, and PostgreSQL to build scalable and efficient systems.",
      "Gained practical exposure to AWS cloud services: secure storage, access management, and deployment.",
    ],
    tech: ["React.js", "Node.js", "PostgreSQL", "AWS"],
  },
];

export const education = [
  {
    degree: "BE in Computer Science (AI&ML)",
    institution: "Vidyavardhaka College of Engineering, Mysore",
    duration: "2022 – 2026",
    score: "CGPA: 8.99",
  },
  {
    degree: "2nd PUC",
    institution: "Base PU College, Mysuru",
    duration: "2020 – 2022",
    score: "93%",
  },
  {
    degree: "10th",
    institution: "Parivarthana School, Srirangapatna",
    duration: "2020",
    score: "86%",
  },
];

export const stats = [
  { label: "CGPA (BE AI&ML)", value: "8.99", icon: "graduation-cap" },
  { label: "Internships", value: "2", icon: "briefcase" },
  { label: "Key Projects", value: "3+", icon: "rocket" },
  { label: "Focus Area", value: "AI & Backend", icon: "brain" },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/pavanchandrakc", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/pavanchandra-k-c", icon: "linkedin" },
  { name: "Email", url: "mailto:pavanchandra2599@gmail.com", icon: "mail" },
];
