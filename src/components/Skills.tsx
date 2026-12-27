import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Cpu } from "lucide-react";
import { skills, skillCategories } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: "easeOut" as const },
  }),
};

const categoryColors: Record<string, string> = {
  Language: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
  Frontend: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30",
  Backend: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30",
  Database: "from-orange-500/20 to-amber-500/20 border-orange-500/30",
  Tools: "from-rose-500/20 to-pink-500/20 border-rose-500/30",
};

const categoryTextColors: Record<string, string> = {
  Language: "text-violet-400",
  Frontend: "text-cyan-400",
  Backend: "text-emerald-400",
  Database: "text-orange-400",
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
    <section id="skills" className="py-28 px-4 relative" ref={ref}>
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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-border/60 text-xs font-medium text-muted-foreground mb-4">
            <Cpu size={12} />
            SKILLS & TECHNOLOGIES
          </div>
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
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-lg shadow-primary/30"
                  : "glass border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, i) => (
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
                
                <span className="text-3xl z-10">{skill.icon}</span>
                <span className="text-sm font-medium text-center z-10 leading-tight">{skill.name}</span>
                <span className={`text-[10px] font-medium uppercase tracking-wider z-10 ${categoryTextColors[skill.category] || "text-muted-foreground"}`}>
                  {skill.category}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom note */}
        <motion.p
          className="text-center text-muted-foreground text-sm mt-10"
          variants={fadeUp}
          custom={5}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          …and always learning more 🚀
        </motion.p>
      </div>
    </section>
  );
}
