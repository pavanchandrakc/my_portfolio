import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { User, MapPin, Brain, Database, Code, Zap, RotateCw } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const highlights = [
  { icon: Code, label: "Agentic AI & LLMs", color: "text-[#8DB9F0]" },
  { icon: Zap, label: "FastAPI & Node.js APIs", color: "text-[#E9E8F8]" },
  { icon: Database, label: "PostgreSQL & AWS", color: "text-[#8DB9F0]" },
  { icon: Brain, label: "MCP & Evaluation", color: "text-[#E9E8F8]" },
];

const personas = [
  {
    key: "ai",
    label: "AI Builder",
    headline: "Agentic AI, LLMs & MCP Tooling",
    copy: "I build LLM-based agents and Model Context Protocol (MCP) servers that connect AI assistants to real workflows—backed by prompt engineering and evaluation harnesses.",
  },
  {
    key: "backend",
    label: "Backend",
    headline: "FastAPI, Node.js & PostgreSQL",
    copy: "I design scalable backend services, REST APIs, and relational schemas in PostgreSQL with clean error handling and secure AWS S3 / IAM file exchange.",
  },
  {
    key: "debug",
    label: "Debugger",
    headline: "Logs, Schemas & Eval Harnesses",
    copy: "I enjoy tracing issues end-to-end—inspecting service logs, querying database schemas, and running evaluation suites to keep AI systems reliable.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [flipped, setFlipped] = useState(false);
  const [personaIdx, setPersonaIdx] = useState(0);

  const activePersona = personas[personaIdx];

  return (
    <section id="about" className="py-16 sm:py-24 px-4 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#8DB9F0]/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="outline" className="mb-4">
            <User size={12} />
            ABOUT ME
          </Badge>
          <h2 className="section-title mb-4">
            Crafting Code with{" "}
            <span className="font-editorial gradient-text pr-1">Purpose</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Flip my developer pass or switch perspectives below
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left — 3D Flippable Developer Pass */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((f) => !f);
                }
              }}
              className="relative w-64 h-80 sm:w-72 sm:h-88 cursor-pointer group"
              style={{ perspective: "1200px" }}
            >
              <div className="pointer-events-none absolute -inset-3 rounded-[34px] bg-[radial-gradient(circle_at_center,rgba(141,185,240,0.22),transparent_70%)] blur-xl" />

              <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 160, damping: 18 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative w-full h-full"
              >
                {/* Front Face */}
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0 rounded-3xl overflow-hidden border border-[#E9E8F8]/20 glass-card shadow-[0_24px_55px_rgba(4,6,14,0.65)]"
                >
                  <img
                    src="https://avatars.githubusercontent.com/pavanchandrakc?v=4"
                    alt="Pavan Chandra K C"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://ui-avatars.com/api/?name=Pavan+Chandra&background=080B14&color=8DB9F0&size=288&bold=true&font-size=0.4";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-transparent to-transparent opacity-85" />
                  <div className="absolute top-3 right-3 rounded-full border border-[#E9E8F8]/20 bg-[#080B14]/75 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono text-[#8DB9F0] inline-flex items-center gap-1">
                    <RotateCw size={10} /> Flip pass
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-display font-bold text-[#E9E8F8]">
                        {personalInfo.name}
                      </div>
                      <div className="text-[11px] font-mono text-[#8DB9F0] inline-flex items-center gap-1">
                        <MapPin size={10} /> {personalInfo.location}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back Face (180deg) */}
                <div
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  className="absolute inset-0 rounded-3xl border border-[#8DB9F0]/40 bg-gradient-to-br from-[#121A30] via-[#0B1020] to-[#080B14] p-6 flex flex-col justify-between shadow-[0_24px_55px_rgba(4,6,14,0.7)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#8DB9F0]">
                      DEV PASS // 01
                    </span>
                    <RotateCw size={13} className="text-[#E9E8F8]/60" />
                  </div>

                  <div className="space-y-3 my-auto">
                    <div>
                      <div className="text-[10px] font-mono text-[#E9E8F8]/50">DEGREE</div>
                      <div className="text-xs font-semibold text-[#E9E8F8]">
                        BE CS (AI&amp;ML) · 8.99 CGPA
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#E9E8F8]/50">CORE STACK</div>
                      <div className="text-xs font-semibold text-[#8DB9F0]">
                        Python · FastAPI · LLMs · MCP
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-[#E9E8F8]/50">DATA &amp; CLOUD</div>
                      <div className="text-xs font-semibold text-[#E9E8F8]">
                        PostgreSQL · AWS S3 · IAM · Node.js
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E9E8F8]/12 flex items-center justify-between text-[11px] font-mono text-[#8DB9F0]">
                    <span>{personalInfo.location}</span>
                    <span>Click to flip ↻</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Interactive Persona Switcher & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-7"
          >
            {/* Persona Tabs */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] p-1.5 mb-6">
              {personas.map((p, idx) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setPersonaIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all cursor-pointer ${
                    personaIdx === idx
                      ? "bg-gradient-to-r from-[#E9E8F8] to-[#8DB9F0] text-[#080B14] font-bold shadow-sm"
                      : "text-muted-foreground hover:text-[#E9E8F8]"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePersona.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mb-7"
              >
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#E9E8F8] mb-3">
                  {activePersona.headline}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  {activePersona.copy}
                </p>
                <p className="text-sm text-muted-foreground/85 leading-relaxed">
                  {personalInfo.bio}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map(({ icon: Icon, label, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                >
                  <SpotlightCard className="rounded-xl px-4 py-3 flex items-center gap-3 hover:border-[#8DB9F0]/40">
                    <Icon size={16} className={color} />
                    <span className="text-sm font-medium text-[#E9E8F8]">{label}</span>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                  View GitHub
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
