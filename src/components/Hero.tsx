import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Brain, Briefcase, GraduationCap, Mail, Rocket, Sparkles, type LucideIcon } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo, stats } from "@/data/portfolio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

// Floating orb component
function Orb({ className }: { className: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    />
  );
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
          className="text-primary font-display font-semibold tracking-wide"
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
        className="relative z-10 max-w-5xl mx-auto text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <Badge variant="outline" className="px-4 py-2 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Open to opportunities
            <Sparkles size={13} className="text-primary" />
          </Badge>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-foreground mb-3"
        >
          Hi, I'm{" "}
          <span className="gradient-text">Pavan</span>
        </motion.h1>

        {/* Role */}
        <motion.div
          variants={itemVariants}
          className="text-xl sm:text-2xl lg:text-[1.75rem] mb-5"
        >
          <TypedText />
        </motion.div>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed mb-9"
        >
          {personalInfo.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-12"
        >
          <Button
            size="lg"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Sparkles size={16} />
            View Projects
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
              <FaGithub size={16} />
              GitHub Profile
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={`mailto:${personalInfo.email}`}>
              <Mail size={16} />
              Say Hello
            </a>
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10 sm:mb-14">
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
              className="flex items-center gap-2 px-4 py-2 glass rounded-xl border border-border/50 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <Icon size={15} />
              {label}
            </motion.a>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => {
            const StatIcon = statIcons[stat.icon] || Rocket;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card className="rounded-2xl px-4 py-5 text-center border-border/50 hover:border-primary/30 group">
                  <div className="flex justify-center mb-2 text-primary">
                    <StatIcon size={24} />
                  </div>
                  <div className="font-display text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToAbout}
        className="mt-10 sm:mt-12 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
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
