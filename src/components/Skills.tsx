import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/data/portfolio";

const groups = [
  { label: "AI / ML & Agentic AI", categories: ["AI / ML"] },
  { label: "Backend & APIs", categories: ["Backend"] },
  { label: "Languages & Frontend", categories: ["Language", "Frontend"] },
  { label: "Databases", categories: ["Database"] },
  { label: "Cloud & DevOps", categories: ["Cloud & DevOps"] },
  { label: "Tools & Practices", categories: ["Tools"] },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="relative px-6 py-16 md:px-10 md:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Skills</p>
          <h2 className="section-heading max-w-3xl">
            Tools and technologies across my engineering stack.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, idx) => {
            const groupSkills = skills.filter((s) =>
              group.categories.includes(s.category)
            );
            return (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 18 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
                }
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="surface-card rounded-2xl p-6"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6a6660]">
                  {group.label}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {groupSkills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full border border-[#f5f3ee]/10 bg-[#050505]/70 px-3 py-1.5 font-mono text-xs text-[#f5f3ee] transition-colors hover:border-[#f5f3ee]/28"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
