import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Brain, Cpu, Database, FolderGit2, Server, Sparkles } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface DoorItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  icon: typeof Brain;
  accent: string;
  summary: string;
  bullets: string[];
  tags: string[];
  targetSection: string;
}

const doors: DoorItem[] = [
  {
    id: "ai-ml",
    num: "01",
    title: "AI / ML & Agents",
    subtitle: "LLMs · Prompting · MCP",
    icon: Brain,
    accent: "from-[#17233B] via-[#0E1525] to-[#080B14]",
    summary:
      "Designing agentic AI workflows, Model Context Protocol (MCP) tool servers, and automated LLM evaluation harnesses.",
    bullets: [
      "Built & extended LLM-based agents using Python and FastAPI at Eli Lilly.",
      "Created the Leave Management MCP Server for HR leave approvals, balances, and calendars.",
      "Tested response quality and debugged defects using an LLM evaluation harness.",
    ],
    tags: ["LLM Agents", "Model Context Protocol", "Prompt Engineering", "LLM Evaluation"],
    targetSection: "#skills",
  },
  {
    id: "backend",
    num: "02",
    title: "Backend & APIs",
    subtitle: "FastAPI · Node.js · REST",
    icon: Server,
    accent: "from-[#141D33] via-[#0C1220] to-[#080B14]",
    summary:
      "Engineering resilient, well-structured backend services and REST APIs with clean error handling and logging.",
    bullets: [
      "Built scalable Python/FastAPI microservices powering agentic workflows.",
      "Developed full-stack Node.js and React.js applications at Techcanopy Software Labs.",
      "Performed root-cause analysis using service logs and structured API diagnostics.",
    ],
    tags: ["Python", "FastAPI", "Node.js", "REST APIs", "React.js"],
    targetSection: "#skills",
  },
  {
    id: "cloud-data",
    num: "03",
    title: "Data & Cloud",
    subtitle: "PostgreSQL · AWS S3 · IAM",
    icon: Database,
    accent: "from-[#182138] via-[#0D1322] to-[#080B14]",
    summary:
      "Modeling relational persistence layers in PostgreSQL and managing secure cloud storage and access on AWS.",
    bullets: [
      "Designed PostgreSQL schemas and queries for workflow automation and debugging.",
      "Used AWS S3 for secure file exchange between LLM agents and backend services.",
      "Configured AWS IAM access management and containerized deployments.",
    ],
    tags: ["PostgreSQL", "AWS S3", "AWS IAM", "Containerization", "Git"],
    targetSection: "#experience",
  },
  {
    id: "projects",
    num: "04",
    title: "Selected Builds",
    subtitle: "MCP · Soundscape · Weather",
    icon: FolderGit2,
    accent: "from-[#1B2842] via-[#0F1627] to-[#080B14]",
    summary:
      "End-to-end projects combining AI/ML models, MCP integrations, and web interfaces.",
    bullets: projects.map((p) => `${p.title} — ${p.description}`),
    tags: ["Leave Management MCP", "Soundscape AI", "Weather Prediction"],
    targetSection: "#projects",
  },
];

export default function DoorsShowcase() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [activeDoor, setActiveDoor] = useState<DoorItem | null>(null);

  return (
    <section id="doors" className="py-16 sm:py-24 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <Badge variant="outline" className="mb-4">
            <Sparkles size={12} />
            INTERACTIVE EXPLORER
          </Badge>
          <h2 className="section-title mb-3">
            Magic happens{" "}
            <span className="font-editorial gradient-text pr-1">behind the doors</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Hover to peek inside or click any door to explore my craft
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!activeDoor ? (
            <motion.div
              key="doors-grid"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {doors.map((door) => {
                const Icon = door.icon;
                const isOpen = hoveredId === door.id;

                return (
                  <div
                    key={door.id}
                    onMouseEnter={() => setHoveredId(door.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setActiveDoor(door)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveDoor(door);
                      }
                    }}
                    className="group relative h-[340px] sm:h-[370px] rounded-t-[160px] rounded-b-3xl border border-[#E9E8F8]/15 bg-[#060911] p-2 cursor-pointer shadow-[0_20px_50px_rgba(4,6,14,0.65)] hover:border-[#8DB9F0]/60 transition-colors overflow-hidden"
                    style={{ perspective: "1200px" }}
                  >
                    {/* Glowing interior behind the door */}
                    <div
                      className={`absolute inset-2 z-20 rounded-t-[152px] rounded-b-2xl bg-[radial-gradient(circle_at_50%_40%,rgba(141,185,240,0.32),rgba(233,232,248,0.08)_55%,#080B14_92%)] flex flex-col items-center justify-center p-5 text-center transition-opacity duration-300 ${
                        isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <Icon size={28} className="text-[#8DB9F0] mb-2" />
                      <div className="text-sm font-display font-bold text-[#E9E8F8] mb-1">
                        {door.title}
                      </div>
                      <p className="text-xs text-[#E9E8F8]/75 line-clamp-3 mb-3">
                        {door.summary}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#8DB9F0]">
                        Enter <ArrowUpRight size={12} />
                      </span>
                    </div>

                    {/* Swinging Door Panel */}
                    <motion.div
                      animate={{
                        rotateY: isOpen ? -78 : 0,
                        opacity: isOpen ? 0.12 : 1,
                      }}
                      transition={{ type: "spring", stiffness: 160, damping: 20 }}
                      style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                      className={`pointer-events-none relative z-10 w-full h-full rounded-t-[152px] rounded-b-2xl border border-[#E9E8F8]/14 bg-gradient-to-b ${door.accent} flex flex-col items-center justify-between py-8 px-5 shadow-[inset_0_1px_0_rgba(233,232,248,0.1)]`}
                    >
                      {/* Door Top Arch Molding */}
                      <div className="w-28 h-16 rounded-t-full border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] flex items-center justify-center">
                        <span className="font-mono text-xs text-[#8DB9F0]">{door.num}</span>
                      </div>

                      {/* Nameplate */}
                      <div className="rounded-xl border border-[#8DB9F0]/35 bg-[#080B14]/85 px-4 py-2.5 text-center shadow-lg">
                        <div className="text-sm font-display font-bold text-[#E9E8F8]">
                          {door.title}
                        </div>
                        <div className="text-[10px] font-mono text-[#E9E8F8]/60 mt-0.5">
                          {door.subtitle}
                        </div>
                      </div>

                      {/* Door Handle + Bottom Panel */}
                      <div className="w-full flex items-center justify-end pr-2">
                        <div className="h-2.5 w-7 rounded-full bg-gradient-to-r from-[#8DB9F0] to-[#E9E8F8] shadow-[0_0_12px_rgba(141,185,240,0.5)]" />
                      </div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="door-detail"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="glass-card rounded-3xl border border-[#8DB9F0]/35 p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveDoor(null)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9E8F8]/15 bg-[#E9E8F8]/5 px-4 py-2 text-xs font-medium text-[#E9E8F8] hover:border-[#8DB9F0]/60 hover:text-[#8DB9F0] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  Back to the doors
                </button>

                <span className="font-mono text-xs text-[#8DB9F0]">
                  DOOR {activeDoor.num} · {activeDoor.subtitle}
                </span>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E9E8F8] to-[#8DB9F0] text-[#080B14] mb-4">
                    <activeDoor.icon size={24} />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#E9E8F8] mb-3">
                    {activeDoor.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
                    {activeDoor.summary}
                  </p>
                  <Button
                    onClick={() => {
                      const target = activeDoor.targetSection;
                      setActiveDoor(null);
                      setTimeout(() => {
                        document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }}
                  >
                    <Cpu size={15} />
                    Jump to Full Section
                  </Button>
                </div>

                <div className="lg:col-span-7 space-y-3">
                  {activeDoor.bullets.map((b) => (
                    <div
                      key={b}
                      className="rounded-2xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] p-4 text-sm text-[#E9E8F8]/85 leading-relaxed flex items-start gap-3"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8DB9F0] flex-shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {activeDoor.tags.map((t) => (
                      <Badge key={t} className="rounded-lg px-3 py-1">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
