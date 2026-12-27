import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Brain, Briefcase, GraduationCap, Mail, Rocket, Sparkles, type LucideIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo, stats } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";

const statIcons: Record<string, LucideIcon> = {
  "graduation-cap": GraduationCap,
  briefcase: Briefcase,
  rocket: Rocket,
  brain: Brain,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

function Orb({ className }: { className: string }) {
  return <div className={`absolute rounded-full blur-3xl pointer-events-none ${className}`} />;
}

const roles = [
  "AI/ML & Backend Developer",
  "Agentic AI & LLM Engineer",
  "Python & FastAPI Builder",
  "MCP Systems Developer",
];

function TypedText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="inline-flex items-center justify-center min-h-[2.25rem]">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: "easeOut" as const }}
          className="text-primary font-display font-semibold italic tracking-wide text-xl sm:text-2xl"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export default function Hero() {
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-14 sm:pt-28 sm:pb-20"
    >
      {/* Background Orbs */}
      <Orb className="w-[600px] h-[600px] bg-primary/10 -top-32 -left-32" />
      <Orb className="w-[400px] h-[400px] bg-accent/8 top-1/4 right-0" />
      <Orb className="w-[300px] h-[300px] bg-primary/8 bottom-0 left-1/4" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

      {/* Main Content */}
      <motion.div
        className="relative z-10 w-full max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-foreground mb-3 leading-[1.05]"
        >
          Hi, I'm{" "}
          <span className="font-editorial gradient-text pr-1">Pavan</span>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl lg:text-[1.75rem] mb-5 flex justify-center"
        >
          <TypedText />
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-9"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10"
        >
          <Button
            size="lg"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Sparkles size={16} />
            Explore Projects
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
              <FaGithub size={16} />
              GitHub
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={`mailto:${personalInfo.email}`}>
              <Mail size={16} />
              Contact
            </a>
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-14"
        >
          {[
            { href: personalInfo.github, icon: FaGithub, label: "GitHub" },
            { href: personalInfo.linkedin, icon: FaLinkedin, label: "LinkedIn" },
            { href: `mailto:${personalInfo.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3.5 py-2 glass rounded-xl border border-border/50 text-xs sm:text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-300"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Icon size={14} />
              {label}
            </motion.a>
          ))}
        </motion.div>

        {/* Stats with upward Lime Glow */}
        <motion.div
          variants={itemVariants}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-x-6 -top-10 -bottom-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(198,244,50,0.24)_0%,rgba(198,244,50,0.06)_45%,transparent_72%)] blur-2xl" />
          <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat, i) => {
            const StatIcon = statIcons[stat.icon] || Rocket;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <SpotlightCard className="rounded-2xl px-4 py-5 text-center border-border/50 hover:border-primary/35 group">
                  <div className="flex justify-center mb-2 text-primary">
                    <StatIcon size={22} />
                  </div>
                  <div className="font-display text-xl sm:text-2xl font-bold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </SpotlightCard>
              </motion.div>
            );
          })}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="mt-10 sm:mt-12 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        whileHover={{ scale: 1.1 }}
      >
        <span className="text-xs font-medium">Scroll down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" as const }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
