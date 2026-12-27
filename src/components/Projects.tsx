import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ExternalLink, Layers, Star, Workflow, X, Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: "easeOut" as const },
  }),
};

const categoryColors: Record<string, string> = {
  "AI / ML": "bg-[#8DB9F0]/15 text-[#8DB9F0] border-[#8DB9F0]/35",
  Frontend: "bg-[#E9E8F8]/10 text-[#E9E8F8] border-[#E9E8F8]/25",
  "Full Stack": "bg-[#8DB9F0]/10 text-[#8DB9F0] border-[#8DB9F0]/30",
  Backend: "bg-[#E9E8F8]/10 text-[#E9E8F8] border-[#E9E8F8]/25",
};

type Project = (typeof projects)[number];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Badge variant="outline" className="mb-4">
            <Layers size={12} />
            PROJECTS
          </Badge>
          <h2 className="section-title mb-4">
            Things I've{" "}
            <span className="font-editorial gradient-text pr-1">Built</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Click any project to inspect its system architecture and pipeline
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(cat)}
              className="rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 h-auto text-xs sm:text-sm"
            >
              {cat}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                custom={i}
                variants={fadeUp}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                exit={{ opacity: 0, scale: 0.92 }}
                whileHover={{ y: -6 }}
                className="flex"
              >
                <SpotlightCard
                  onClick={() => setSelectedProject(project)}
                  className="group w-full flex flex-col cursor-pointer hover:border-primary/45"
                >
                  {/* Top accent bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#8DB9F0]/60" />

                  <div className="p-6 flex flex-col flex-1">
                    {/* Header row */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex flex-col gap-2">
                        {project.featured && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                            <Star size={10} fill="currentColor" /> Featured
                          </span>
                        )}
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border w-fit ${
                            categoryColors[project.category] || "bg-muted text-muted-foreground border-border"
                          }`}
                        >
                          {project.category}
                        </span>
                      </div>
                      <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                        {project.github && (
                          <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl glass border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label={`${project.title} GitHub`}
                          >
                            <FaGithub size={15} />
                          </motion.a>
                        )}
                        {project.live && (
                          <motion.a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl glass border border-border/60 text-muted-foreground hover:text-foreground hover:border-accent/40 transition-all"
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label={`${project.title} Live Demo`}
                          >
                            <ExternalLink size={15} />
                          </motion.a>
                        )}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-display font-bold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="inline-flex items-center gap-1 text-[11px] text-muted-foreground"
                        >
                          <Zap size={9} className="text-primary" />
                          {h}
                        </span>
                      ))}
                    </div>

                    {/* Tech Stack + Inspect */}
                    <div className="pt-4 border-t border-border/40 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-primary/20 bg-primary/10 text-primary"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary/80 group-hover:text-primary flex-shrink-0">
                        <Workflow size={12} />
                        Flow
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          className="text-center mt-14"
          variants={fadeUp}
          custom={5}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <p className="text-muted-foreground mb-4">Want to see more? Check out all my repositories</p>
          <Button variant="outline" asChild>
            <a
              href="https://github.com/pavanchandrakc"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={16} />
              View All on GitHub
            </a>
          </Button>
        </motion.div>
      </div>

      {/* Interactive Architecture Dialog */}
      <Dialog.Root
        open={Boolean(selectedProject)}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#04060D]/80 backdrop-blur-sm" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-[#E9E8F8]/18 bg-[#080B14] p-6 sm:p-8 shadow-[0_24px_70px_rgba(4,6,14,0.8)] focus:outline-none">
            {selectedProject && (
              <>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <Badge className="mb-2">{selectedProject.category}</Badge>
                    <Dialog.Title className="text-xl sm:text-2xl font-display font-bold text-foreground">
                      {selectedProject.title}
                    </Dialog.Title>
                  </div>
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="p-2 rounded-full border border-white/15 bg-white/5 text-muted-foreground hover:text-foreground cursor-pointer"
                      aria-label="Close modal"
                    >
                      <X size={16} />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {selectedProject.description}
                </Dialog.Description>

                {/* Architecture Flow */}
                <div className="mb-6">
                  <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3 flex items-center gap-1.5">
                    <Workflow size={13} />
                    System Architecture Flow
                  </div>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
                    {selectedProject.architecture.map((node, idx) => (
                      <div key={node} className="flex items-center gap-2">
                        <div className="rounded-xl border border-[#8DB9F0]/35 bg-[#E9E8F8]/[0.04] px-3 py-2 text-xs font-medium text-[#E9E8F8] flex-1 sm:flex-initial">
                          {node}
                        </div>
                        {idx < selectedProject.architecture.length - 1 && (
                          <ArrowRight
                            size={14}
                            className="text-primary hidden sm:inline flex-shrink-0"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack & Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/50">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tech.map((t) => (
                      <Badge key={t} variant="outline" className="rounded-md px-2.5 py-0.5 text-[11px]">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  {selectedProject.github && (
                    <Button size="sm" asChild>
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub size={14} />
                        Source Code
                      </a>
                    </Button>
                  )}
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
