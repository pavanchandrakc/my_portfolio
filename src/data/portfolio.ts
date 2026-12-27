// =====================================================================
// PORTFOLIO DATA — Pavan Chandra K C
// =====================================================================

export const personalInfo = {
  name: "Pavan Chandra K C",
  title: "Full Stack Developer",
  tagline: "Building impactful digital experiences with clean code & modern tech.",
  bio: "I'm a passionate Full Stack Developer who loves crafting seamless, user-centric applications. I thrive at the intersection of design and engineering — turning complex problems into elegant, scalable solutions. Whether it's a sleek UI or a robust backend, I bring precision and creativity to every project.",
  email: "pavanchandrakc@gmail.com",
  location: "India",
  github: "https://github.com/pavanchandrakc",
  linkedin: "https://www.linkedin.com/in/pavanchandra-k-c",
  resumeUrl: "https://drive.google.com/file/d/1n6zXXkpn-YF38O8apUKf27cWTADOJp4R/view?usp=drive_link",
  avatarUrl: "https://avatars.githubusercontent.com/u/pavanchandrakc?v=4",
};

export const skills = [
  // Languages
  { name: "JavaScript", category: "Language", icon: "⚡" },
  { name: "TypeScript", category: "Language", icon: "🔷" },
  { name: "Python", category: "Language", icon: "🐍" },
  { name: "Java", category: "Language", icon: "☕" },
  { name: "C/C++", category: "Language", icon: "⚙️" },

  // Frontend
  { name: "React.js", category: "Frontend", icon: "⚛️" },
  { name: "Next.js", category: "Frontend", icon: "▲" },
  { name: "HTML5 & CSS3", category: "Frontend", icon: "🎨" },
  { name: "Tailwind CSS", category: "Frontend", icon: "💨" },

  // Backend
  { name: "Node.js", category: "Backend", icon: "🟢" },
  { name: "Express.js", category: "Backend", icon: "🚂" },
  { name: "REST APIs", category: "Backend", icon: "🔗" },
  { name: "FastAPI", category: "Backend", icon: "⚡" },

  // Database
  { name: "MongoDB", category: "Database", icon: "🍃" },
  { name: "PostgreSQL", category: "Database", icon: "🐘" },
  { name: "MySQL", category: "Database", icon: "🗄️" },
  { name: "Firebase", category: "Database", icon: "🔥" },

  // Tools
  { name: "Git & GitHub", category: "Tools", icon: "🔀" },
  { name: "Docker", category: "Tools", icon: "🐳" },
  { name: "VS Code", category: "Tools", icon: "💻" },
  { name: "Figma", category: "Tools", icon: "🎭" },
];

export const skillCategories = ["Language", "Frontend", "Backend", "Database", "Tools"];

export const projects = [
  {
    id: 1,
    title: "Soundscape AI",
    description: "An AI-powered soundscape generation platform that creates immersive, dynamic audio environments using machine learning. Users can generate, customize, and explore unique soundscapes tailored to their mood, focus, or relaxation needs.",
    tech: ["Python", "AI/ML", "Audio Processing", "React", "API Integration"],
    github: "https://github.com/pavanchandrakc/soundscape-ai",
    live: "",
    image: "",
    featured: true,
    category: "AI / ML",
    highlights: ["AI-powered generation", "Real-time audio", "Custom soundscapes"],
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "A modern, animated personal portfolio built with React, Tailwind CSS, and Framer Motion. Features dark glassmorphism design, smooth page transitions, a filterable skills section, and a fully responsive layout optimized for all devices.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite"],
    github: "https://github.com/pavanchandrakc",
    live: "",
    image: "",
    featured: true,
    category: "Frontend",
    highlights: ["Glassmorphism UI", "Framer Motion animations", "Fully responsive"],
  },
  {
    id: 3,
    title: "Full Stack Web App",
    description: "A comprehensive full-stack application featuring authentication, real-time data management, and RESTful API integration. Built with the MERN stack with a focus on performance, scalability, and clean architecture.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/pavanchandrakc",
    live: "",
    image: "",
    featured: false,
    category: "Full Stack",
    highlights: ["JWT Authentication", "REST API", "MongoDB Atlas"],
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Personal Projects & Open Source",
    duration: "2022 – Present",
    description: "Building and shipping full-stack web applications — from UI to database. Actively contributing to open source and constantly learning new technologies.",
    tech: ["React", "Node.js", "TypeScript", "MongoDB"],
  },
];

export const stats = [
  { label: "Projects Shipped", value: "15+", icon: "🚀" },
  { label: "GitHub Repos", value: "20+", icon: "📁" },
  { label: "Technologies Used", value: "20+", icon: "⚡" },
  { label: "Cups of Coffee", value: "∞", icon: "☕" },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/pavanchandrakc", icon: "github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/pavanchandra-k-c", icon: "linkedin" },
  { name: "Email", url: "mailto:pavanchandrakc@gmail.com", icon: "mail" },
];
