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
  Layers,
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
import { SpotlightCard } from "@/components/ui/spotlight-card";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" as const },
  }),
};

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

const stackTiers = [
  {
    tier: "01",
    title: "AI / ML & Agentic Intelligence",
    categories: ["AI / ML"],
  },
  {
    tier: "02",
    title: "Backend Services & Languages",
    categories: ["Backend", "Language", "Frontend"],
  },
  {
    tier: "03",
    title: "Data, Cloud & Engineering Ops",
    categories: ["Database", "Cloud & DevOps", "Tools"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedSkillName, setSelectedSkillName] = useState<string>(skills[0].name);

  const categories = ["All", ...skillCategories];

  const selectedSkill =
    skills.find((s) => s.name === selectedSkillName) || skills[0];

  const connectedSet = new Set(selectedSkill.connectsTo);

  const visibleTiers = stackTiers.filter((tier) =>
    activeCategory === "All"
      ? true
      : tier.categories.includes(activeCategory)
  );

  const SelectedIcon = skillIcons[selectedSkill.icon] || Code2;

  return (
    <section id="skills" className="py-16 sm:py-24 px-4 relative overflow-hidden" ref={ref}>
      <div className="absolute left-0 top-1/3 w-80 h-80 bg-primary/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-12"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <Badge variant="outline" className="mb-4">
            <Cpu size={12} />
            TECH ARSENAL
          </Badge>
          <h2 className="section-title mb-4">
            Interactive{" "}
            <span className="font-editorial gradient-text pr-1">System Stack</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Select any technology node to inspect how it connects across my AI/ML and backend stack
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-10"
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

        {/* Interactive Architecture Stack + Live Inspector */}
        <motion.div
          variants={fadeUp}
          custom={2}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-12 gap-6 items-start mb-12"
        >
          {/* Left: Layered Architecture Nodes */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            {visibleTiers.map((tier) => {
              const tierSkills = skills.filter((s) =>
                activeCategory === "All"
                  ? tier.categories.includes(s.category)
                  : s.category === activeCategory
              );

              if (tierSkills.length === 0) return null;

              return (
                <div
                  key={tier.tier}
                  className="rounded-3xl border border-border/60 glass-card p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-primary/15 text-primary border border-primary/25">
                        LAYER {tier.tier}
                      </span>
                      <h3 className="text-sm sm:text-base font-display font-bold text-foreground">
                        {tier.title}
                      </h3>
                    </div>
                    <Layers size={14} className="text-muted-foreground hidden sm:block" />
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {tierSkills.map((skill) => {
                      const SkillIcon = skillIcons[skill.icon] || Code2;
                      const isSelected = selectedSkill.name === skill.name;
                      const isConnected = connectedSet.has(skill.name);

                      return (
                        <motion.button
                          key={skill.name}
                          type="button"
                          onClick={() => setSelectedSkillName(skill.name)}
                          onMouseEnter={() => setSelectedSkillName(skill.name)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.97 }}
                          className={`group relative inline-flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "border-[#8DB9F0]/75 bg-gradient-to-br from-[#8DB9F0]/25 via-[#8DB9F0]/14 to-[#080B14]/90 text-[#E9E8F8] shadow-[inset_0_1px_0_rgba(233,232,248,0.2),0_10px_28px_rgba(141,185,240,0.24)]"
                              : isConnected
                                ? "border-[#8DB9F0]/45 bg-gradient-to-br from-[#8DB9F0]/14 to-[#E9E8F8]/[0.03] text-[#E9E8F8] shadow-[0_0_20px_rgba(141,185,240,0.14)]"
                                : "border-[#E9E8F8]/12 bg-gradient-to-br from-[#E9E8F8]/[0.04] to-transparent text-muted-foreground hover:text-[#E9E8F8] hover:border-[#8DB9F0]/40"
                          }`}
                        >
                          <SkillIcon
                            size={16}
                            className={
                              isSelected
                                ? "text-[#8DB9F0]"
                                : isConnected
                                  ? "text-[#E9E8F8]"
                                  : "text-primary/80 group-hover:text-primary"
                            }
                          />
                          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                            {skill.name}
                          </span>
                          {isConnected && !isSelected && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#8DB9F0]" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live Skill Inspector */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <SpotlightCard className="p-6 border-[#8DB9F0]/30">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSkill.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E9E8F8] to-[#8DB9F0] text-[#080B14] shadow-lg">
                      <SelectedIcon size={22} />
                    </div>
                    <Badge variant="outline" className="font-mono text-[11px]">
                      {selectedSkill.category}
                    </Badge>
                  </div>

                  <h3 className="text-xl font-display font-bold text-[#E9E8F8] mb-2">
                    {selectedSkill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {selectedSkill.detail}
                  </p>

                  <div className="pt-4 border-t border-border/50">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-primary mb-2.5">
                      Connected in my stack
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSkill.connectsTo.map((target) => (
                        <button
                          key={target}
                          type="button"
                          onClick={() => setSelectedSkillName(target)}
                          className="text-xs font-medium px-2.5 py-1 rounded-lg border border-[#8DB9F0]/30 bg-[#8DB9F0]/10 text-[#8DB9F0] hover:bg-[#8DB9F0]/20 transition-colors cursor-pointer"
                        >
                          {target}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </motion.div>

        {/* Subtle Continuous Tech Marquee */}
        <div className="relative overflow-hidden py-3 border-y border-border/40">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#080B14] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#080B14] to-transparent z-10" />
          <motion.div
            className="flex gap-4 w-max"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          >
            {[...skills, ...skills].map((skill, idx) => {
              const Icon = skillIcons[skill.icon] || Code2;
              return (
                <div
                  key={`${skill.name}-${idx}`}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/50 bg-white/[0.03] text-xs text-muted-foreground whitespace-nowrap"
                >
                  <Icon size={13} className="text-primary" />
                  <span>{skill.name}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
