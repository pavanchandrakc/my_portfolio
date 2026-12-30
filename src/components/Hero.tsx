import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center px-6 pt-28 pb-20 md:px-10 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-[#f5f3ee]"
        >
          {personalInfo.name} · {personalInfo.title}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
          className="mt-6 max-w-4xl text-[clamp(2.4rem,6vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#f5f3ee]"
        >
          I build agentic AI &amp; backend systems end to end.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-[#a8a39c] sm:text-lg"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <Button size="lg" onClick={() => scrollTo("#work")}>
            View selected work
            <ArrowDownRight size={16} />
          </Button>
          <Button variant="outline" size="lg" onClick={() => scrollTo("#contact")}>
            Get in touch
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRight size={15} />
            </a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.34 }}
          className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#f5f3ee]/[0.08] pt-6 font-mono text-xs text-[#a8a39c]"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#f5f3ee]"
          >
            <FaGithub size={14} />
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#f5f3ee]"
          >
            <FaLinkedin size={14} />
            LinkedIn
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-[#f5f3ee]"
          >
            <Mail size={14} />
            {personalInfo.email}
          </a>
          <span className="ml-auto hidden text-[#6a6660] sm:inline">
            {personalInfo.location}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
