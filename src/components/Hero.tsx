import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Mail, MapPin, Sparkles } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { type StageTab } from "@/App";

const roles = [
  "AI/ML Developer",
  "Backend Engineer",
  "Agentic AI Builder",
  "MCP Systems Dev",
];

function NotebookRoleFlip() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative inline-block mt-2" style={{ perspective: "900px" }}>
      {/* Notebook binding rings */}
      <div className="flex justify-between px-4 -mb-1.5 relative z-20">
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className="h-3.5 w-1.5 rounded-full bg-gradient-to-b from-[#E9E8F8]/90 via-[#8DB9F0]/60 to-[#080B14] shadow-sm"
          />
        ))}
      </div>

      {/* Flipping card */}
      <div className="relative rounded-2xl border border-[#E9E8F8]/16 bg-gradient-to-br from-[#131B2E] via-[#0D1322] to-[#080B14] px-6 py-4 sm:px-8 sm:py-5 shadow-[inset_0_1px_0_rgba(233,232,248,0.1),0_20px_45px_rgba(4,6,14,0.6)] overflow-hidden min-w-[260px] sm:min-w-[360px]">
        {/* subtle hole punches */}
        <div className="flex justify-between px-0.5 mb-2 opacity-35">
          {Array.from({ length: 10 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-[#080B14] border border-[#E9E8F8]/25" />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={roles[index]}
            initial={{ rotateX: -75, opacity: 0 }}
            animate={{ rotateX: 0, opacity: 1 }}
            exit={{ rotateX: 75, opacity: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            style={{ transformOrigin: "top center" }}
            className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#E9E8F8]"
          >
            <span className="text-[#8DB9F0]">{roles[index].split(" ")[0]}</span>{" "}
            <span>{roles[index].split(" ").slice(1).join(" ")}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Hero({ onSelectTab }: { onSelectTab: (tab: StageTab) => void }) {
  const scrollToDoors = () => {
    document.querySelector("#doors")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden px-4 pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Atmospheric Sky-Blue & Lavender Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-[500px] h-[500px] rounded-full bg-[#8DB9F0]/14 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[420px] rounded-full bg-[#E9E8F8]/[0.06] blur-3xl" />

      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#E9E8F8]/65 mb-5"
            >
              <span className="h-2 w-2 rounded-full bg-[#8DB9F0]" />
              AI/ML &amp; Backend Developer
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl sm:text-6xl lg:text-[4.25rem] font-display font-extrabold tracking-tight text-[#E9E8F8] leading-[1.06]"
            >
              Hi, I&apos;m <span className="gradient-text">Pavan.</span>
              <br />
              <span className="text-[#E9E8F8]/85 font-semibold text-3xl sm:text-5xl lg:text-[3.25rem]">
                I am a
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mb-7 flex justify-center lg:justify-start"
            >
              <NotebookRoleFlip />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
            >
              <Button size="lg" onClick={scrollToDoors}>
                <Sparkles size={16} />
                Open the Doors
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={`mailto:${personalInfo.email}`}>
                  <Mail size={16} />
                  Start a Project
                </a>
              </Button>
              <div className="flex items-center gap-2 ml-1">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass border border-[#E9E8F8]/14 text-[#E9E8F8]/75 hover:text-[#8DB9F0] hover:border-[#8DB9F0]/50 transition-all"
                  aria-label="GitHub"
                >
                  <FaGithub size={17} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl glass border border-[#E9E8F8]/14 text-[#E9E8F8]/75 hover:text-[#8DB9F0] hover:border-[#8DB9F0]/50 transition-all"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin size={17} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column — Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative group">
              <div className="pointer-events-none absolute -inset-4 rounded-[36px] bg-[radial-gradient(circle_at_center,rgba(141,185,240,0.28),transparent_70%)] blur-2xl opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="relative w-64 h-72 sm:w-80 sm:h-96 rounded-[30px] overflow-hidden border border-[#E9E8F8]/16 glass-card shadow-[0_24px_60px_rgba(4,6,14,0.65)]">
                <img
                  src="https://avatars.githubusercontent.com/pavanchandrakc?v=4"
                  alt={personalInfo.name}
                  className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-display font-bold text-[#E9E8F8]">
                      {personalInfo.name}
                    </div>
                    <div className="text-[11px] font-mono text-[#8DB9F0] inline-flex items-center gap-1">
                      <MapPin size={10} /> {personalInfo.location}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectTab("experience")}
                    className="rounded-full border border-[#E9E8F8]/20 bg-[#080B14]/75 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-[#E9E8F8] hover:border-[#8DB9F0] hover:text-[#8DB9F0] transition-colors cursor-pointer"
                  >
                    My story →
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Meta Strip */}
      <div className="relative z-10 max-w-7xl w-full mx-auto mt-12 pt-5 border-t border-[#E9E8F8]/12 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider text-[#E9E8F8]/55">
        <span>AVAILABLE FOR AI/ML &amp; BACKEND PROJECTS</span>
        <button
          type="button"
          onClick={scrollToDoors}
          className="inline-flex items-center gap-1.5 text-[#E9E8F8]/75 hover:text-[#8DB9F0] transition-colors cursor-pointer"
        >
          Scroll to explore <ArrowDown size={13} />
        </button>
        <span>BASED IN {personalInfo.location.toUpperCase()}</span>
      </div>
    </section>
  );
}
