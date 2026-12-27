import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Atom,
  BarChart3,
  Bot,
  Brain,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  GitBranch,
  Link2,
  Plug,
  Rocket,
  Search,
  Server,
  Sparkles,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { skills, skillCategories } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const skillIcons: Record<string, LucideIcon> = {
  code: Code2,
  zap: Zap,
  atom: Atom,
  bot: Bot,
  brain: Brain,
  sparkles: Sparkles,
  workflow: Workflow,
  plug: Plug,
  "bar-chart": BarChart3,
  rocket: Rocket,
  server: Server,
  link: Link2,
  database: Database,
  cloud: Cloud,
  container: Container,
  "git-branch": GitBranch,
  search: Search,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

const categoryColors: Record<string, string> = {
  "AI / ML": "from-indigo-500/20 to-violet-500/20 border-indigo-500/30",
  Language: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
  Frontend: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30",
  Backend: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  Database: "from-orange-500/20 to-amber-500/20 border-orange-500/30",
  "Cloud & DevOps": "from-sky-500/20 to-blue-500/20 border-sky-500/30",
  Tools: "from-rose-500/20 to-pink-500/20 border-rose-500/30",
};

const categoryTextColors: Record<string, string> = {
  "AI / ML": "text-indigo-400",
  Language: "text-violet-400",
  Frontend: "text-cyan-400",
  Backend: "text-emerald-400",
  Database: "text-orange-400",
  "Cloud & DevOps": "text-sky-400",
  Tools: "text-rose-400",
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...skillCategories];
  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-primary/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Badge variant="outline" className="mb-4">
            <Cpu size={12} />
            SKILLS & TECHNOLOGIES
          </Badge>
          <h2 className="section-title mb-4">
            My Tech{" "}
            <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Tools and technologies I use to build things that matter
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
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(cat)}
              className="rounded-full px-3.5 py-1.5 sm:px-4 sm:py-2 h-auto text-xs sm:text-sm"
            >
              {cat}
            </Button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, i) => {
              const SkillIcon = skillIcons[skill.icon] || Code2;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.06, y: -4 }}
                  className={`relative group flex flex-col items-center gap-2 p-4 rounded-2xl border bg-gradient-to-br cursor-default transition-all duration-300 ${
                    categoryColors[skill.category] || "from-gray-500/10 to-gray-600/10 border-gray-500/20"
                  }`}
                >
                  {/* Glow on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/10 to-accent/10" />

                  <SkillIcon size={28} className={`z-10 ${categoryTextColors[skill.category] || "text-primary"}`} />
                  <span className="text-sm font-medium text-center z-10 leading-tight">{skill.name}</span>
                  <span className={`text-[10px] font-medium uppercase tracking-wider z-10 ${categoryTextColors[skill.category] || "text-muted-foreground"}`}>
                    {skill.category}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          className="text-center text-muted-foreground text-sm mt-10 inline-flex items-center justify-center gap-1.5 w-full"
          variants={fadeUp}
          custom={5}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          …and always learning more <Rocket size={14} className="text-primary" />
        </motion.p>
      </div>
    </section>
  );
}
