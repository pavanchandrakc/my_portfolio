import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Layers, Star, Zap } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

const categoryColors: Record<string, string> = {
  "AI / ML": "bg-violet-500/15 text-violet-300 border-violet-500/30",
  "Frontend": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  "Full Stack": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Backend": "bg-orange-500/15 text-orange-300 border-orange-500/30",
};

const techColors = [
  "bg-primary/10 text-primary border-primary/20",
  "bg-accent/10 text-accent border-accent/20",
  "bg-rose-500/10 text-rose-400 border-rose-500/20",
  "bg-amber-500/10 text-amber-400 border-amber-500/20",
  "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState<number | null>(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-28 px-4 relative" ref={ref}>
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border/60 text-xs font-medium text-muted-foreground mb-4">
            <Layers size={12} />
            PROJECTS
          </div>
          <h2 className="section-title mb-4">
            Things I've{" "}
            <span className="gradient-text">Built</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            A selection of projects that showcase my skills and passion for building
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
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "glass border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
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
                exit={{ opacity: 0, scale: 0.9 }}
                className={`relative group glass-card rounded-3xl border border-border/50 overflow-hidden transition-all duration-500 hover:border-primary/40 flex flex-col ${
                  project.featured ? "md:col-span-1" : ""
                }`}
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                whileHover={{ y: -6 }}
              >
                {/* Top gradient bar */}
                <div
                  className={`h-1.5 w-full bg-gradient-to-r transition-all duration-500 ${
                    hovered === project.id
                      ? "from-primary via-accent to-primary opacity-100"
                      : "from-primary/40 via-accent/40 to-primary/40 opacity-60"
                  }`}
                />

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex flex-col gap-2">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-amber-400">
                          <Star size={10} fill="currentColor" /> Featured
                        </span>
                      )}
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                          categoryColors[project.category] || "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        {project.category}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-xl glass border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
                          whileHover={{ scale: 1.1, rotate: -5 }}
                          whileTap={{ scale: 0.95 }}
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
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ExternalLink size={15} />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-display font-bold mb-2 group-hover:gradient-text transition-all duration-300">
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

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-border/40">
                    {project.tech.map((tech, ti) => (
                      <span
                        key={tech}
                        className={`text-[11px] font-medium px-2 py-0.5 rounded-md border ${
                          techColors[ti % techColors.length]
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover glow overlay */}
                <motion.div
                  className="absolute inset-0 rounded-3xl pointer-events-none"
                  animate={{
                    boxShadow:
                      hovered === project.id
                        ? "inset 0 0 60px rgba(139, 92, 246, 0.06)"
                        : "inset 0 0 0px transparent",
                  }}
                  transition={{ duration: 0.4 }}
                />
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
          <motion.a
            href="https://github.com/pavanchandrakc"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <FaGithub size={16} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
