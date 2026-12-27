import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, ChevronRight, ExternalLink, Layers, Sparkles, Workflow, Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";

function ProjectVisualPreview({
  index,
  category,
  title,
  tech,
}: {
  index: number;
  category: string;
  title: string;
  tech: string[];
}) {
  return (
    <div className="relative rounded-2xl border border-[#E9E8F8]/14 bg-gradient-to-br from-[#121A30] via-[#0C1222] to-[#080B14] p-5 sm:p-6 overflow-hidden">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#8DB9F0]/20 blur-2xl" />
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="font-mono text-xs text-[#8DB9F0]">
          PROJECT 0{index + 1} // {category.toUpperCase()}
        </span>
        <span className="text-[11px] font-mono text-[#E9E8F8]/60">
          {tech.length} Technologies
        </span>
      </div>
      <div className="relative z-10 font-display text-xl sm:text-2xl font-bold text-[#E9E8F8] mb-4">
        {title}
      </div>
      <div className="relative z-10 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-lg border border-[#8DB9F0]/25 bg-[#8DB9F0]/10 px-3 py-1 text-xs font-medium text-[#E9E8F8]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedId, setSelectedId] = useState<number>(projects[0].id);
  const [activeStep, setActiveStep] = useState(0);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const activeProject =
    filtered.find((p) => p.id === selectedId) || filtered[0] || projects[0];

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            <Layers size={12} />
            PROJECTS
          </Badge>
          <h2 className="section-title mb-3">
            Things I&apos;ve{" "}
            <span className="font-editorial gradient-text pr-1">Built</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Select a project to inspect its live preview and system architecture
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setFilter(cat);
                setActiveStep(0);
              }}
              className="rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 h-auto text-xs sm:text-sm"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Split Project Studio */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left: Numbered Project Selector Deck */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {filtered.map((project, idx) => {
              const isSelected = activeProject.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(project.id);
                    setActiveStep(0);
                  }}
                  className={`w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? "border-[#8DB9F0]/65 bg-[#11182B] shadow-[0_14px_36px_rgba(141,185,240,0.16)]"
                      : "border-[#E9E8F8]/10 glass-card hover:border-[#8DB9F0]/35"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="font-mono text-xs font-bold text-[#8DB9F0]">
                        0{idx + 1}
                      </span>
                      <span className="text-[11px] font-mono text-[#E9E8F8]/55">
                        · {project.category}
                      </span>
                      {project.featured && (
                        <Sparkles size={11} className="text-[#8DB9F0]" />
                      )}
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#E9E8F8] truncate">
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {project.tech.join(" · ")}
                    </p>
                  </div>
                  <ChevronRight
                    size={18}
                    className={`flex-shrink-0 transition-transform duration-300 ${
                      isSelected ? "text-[#8DB9F0] translate-x-0.5" : "text-[#E9E8F8]/40"
                    }`}
                  />
                </button>
              );
            })}

            <div className="pt-2">
              <Button variant="outline" className="w-full" asChild>
                <a
                  href="https://github.com/pavanchandrakc"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub size={15} />
                  Explore All Repositories on GitHub
                </a>
              </Button>
            </div>
          </div>

          {/* Right: Featured Interactive Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24 }}
              >
                <SpotlightCard className="p-6 sm:p-8 border-[#E9E8F8]/16">
                  {/* Top Visual Header */}
                  <div className="mb-6">
                    <ProjectVisualPreview
                      index={Math.max(0, filtered.findIndex((p) => p.id === activeProject.id))}
                      category={activeProject.category}
                      title={activeProject.title}
                      tech={activeProject.tech}
                    />
                  </div>

                  {/* Title & Links */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                      <Badge className="mb-2">{activeProject.category}</Badge>
                      <h3 className="text-2xl font-display font-bold text-[#E9E8F8]">
                        {activeProject.title}
                      </h3>
                    </div>
                    <div className="flex gap-2">
                      {activeProject.github && (
                        <Button size="sm" asChild>
                          <a
                            href={activeProject.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <FaGithub size={14} />
                            Source
                          </a>
                        </Button>
                      )}
                      {activeProject.live && (
                        <Button size="sm" variant="outline" asChild>
                          <a
                            href={activeProject.live}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink size={14} />
                            Live
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {activeProject.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {activeProject.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 text-xs text-[#E9E8F8]/80 rounded-lg border border-[#E9E8F8]/10 bg-[#E9E8F8]/[0.03] px-2.5 py-1"
                      >
                        <Zap size={11} className="text-[#8DB9F0]" />
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Interactive Architecture Flow */}
                  <div className="pt-5 border-t border-[#E9E8F8]/12">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#8DB9F0] flex items-center gap-1.5">
                        <Workflow size={13} />
                        Architecture Pipeline
                      </span>
                      <span className="text-[11px] font-mono text-[#E9E8F8]/50">
                        Stage {activeStep + 1} / {activeProject.architecture.length}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
                      {activeProject.architecture.map((node, idx) => {
                        const isActive = idx === activeStep;
                        return (
                          <div key={node} className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => setActiveStep(idx)}
                              className={`rounded-xl border px-3 py-2 text-xs font-medium flex-1 sm:flex-initial transition-all cursor-pointer ${
                                isActive
                                  ? "border-[#8DB9F0] bg-gradient-to-r from-[#E9E8F8] to-[#8DB9F0] text-[#080B14] font-bold shadow-[0_6px_18px_rgba(141,185,240,0.3)]"
                                  : "border-[#8DB9F8]/20 bg-[#E9E8F8]/[0.04] text-[#E9E8F8]/85 hover:border-[#8DB9F0]/60"
                              }`}
                            >
                              {idx + 1}. {node}
                            </button>
                            {idx < activeProject.architecture.length - 1 && (
                              <ArrowRight
                                size={14}
                                className="text-[#8DB9F0] hidden sm:inline flex-shrink-0"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
