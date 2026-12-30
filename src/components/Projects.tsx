import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section
      id="work"
      ref={ref}
      className="relative px-6 py-16 md:px-10 md:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">Selected work</p>
          <h2 className="section-heading max-w-3xl">
            Projects built across AI agents, MCP tooling, and web systems.
          </h2>
        </motion.div>

        <div className="mt-10 grid gap-5">
          {projects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="surface-card rounded-2xl p-6 md:p-8"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#6a6660]">
                      <span>0{index + 1}</span>
                      <span>·</span>
                      <span className="uppercase tracking-[0.18em]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-medium tracking-tight text-[#f5f3ee] md:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#a8a39c] md:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[#f5f3ee]/10 bg-[#f5f3ee]/[0.03] px-3 py-1 font-mono text-[11px] text-[#a8a39c]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2 md:flex-col md:items-end">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#f5f3ee]/14 bg-[#050505]/70 px-4 py-2 text-xs font-medium text-[#f5f3ee] transition-colors hover:border-[#f5f3ee]/32 hover:bg-[#141414]"
                      >
                        <FaGithub size={13} />
                        Source
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : project.id)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-[11px] text-[#a8a39c] transition-colors hover:text-[#f5f3ee] cursor-pointer"
                    >
                      {isExpanded ? "Hide flow" : "System flow"}
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-6 border-t border-[#f5f3ee]/[0.08] pt-5">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#6a6660]">
                      System flow
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.architecture.map((stage, sIdx) => (
                        <div key={stage} className="flex items-center gap-2">
                          <span className="rounded-lg border border-[#f5f3ee]/10 bg-[#050505] px-3 py-1.5 font-mono text-xs text-[#f5f3ee]">
                            {sIdx + 1}. {stage}
                          </span>
                          {sIdx < project.architecture.length - 1 && (
                            <span className="font-mono text-xs text-[#6a6660]">
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
