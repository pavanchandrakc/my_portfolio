import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const items = [
  {
    label: "Role",
    title: "Technology Intern · Eli Lilly and Company",
    detail:
      "Building and extending an LLM-based agent with Python, FastAPI, PostgreSQL, AWS S3, and an LLM evaluation harness.",
  },
  {
    label: "Focus",
    title: "Agentic AI & Model Context Protocol (MCP)",
    detail:
      "Designing reliable backend APIs, prompt engineering workflows, and MCP servers connecting AI assistants to tools and data.",
  },
  {
    label: "Education",
    title: "BE in Computer Science (AI&ML) · 8.99 CGPA",
    detail:
      "Vidyavardhaka College of Engineering, Mysore (2022–2026). Focused on machine learning and backend systems.",
  },
];

export default function Currently() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="currently"
      ref={ref}
      className="relative px-6 py-16 md:px-10 md:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
          className="eyebrow"
        >
          Currently
        </motion.p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="surface-card rounded-2xl p-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6a6660]">
                {item.label}
              </span>
              <h3 className="mt-3 text-base font-medium leading-snug text-[#f5f3ee]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a8a39c]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
