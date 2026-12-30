import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative px-6 py-16 md:px-10 md:py-24 lg:px-12"
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.5 }}
          className="surface-card rounded-3xl p-8 md:p-12"
        >
          <p className="eyebrow">Get in touch</p>
          <h2 className="section-heading max-w-2xl">
            Let&apos;s build something meaningful together.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#a8a39c] md:text-base">
            Open to AI/ML and backend engineering conversations, collaborations,
            and opportunities. Reach out directly by email or connect below.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" asChild>
              <a href={`mailto:${personalInfo.email}`}>
                <Mail size={15} />
                {personalInfo.email}
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={copyEmail}
            >
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? "Copied" : "Copy email"}
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#f5f3ee]/[0.08] pt-6 font-mono text-xs text-[#a8a39c]">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5f3ee]"
            >
              <FaGithub size={14} />
              GitHub
              <ArrowUpRight size={12} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5f3ee]"
            >
              <FaLinkedin size={14} />
              LinkedIn
              <ArrowUpRight size={12} />
            </a>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#f5f3ee]"
            >
              Resume
              <ArrowUpRight size={12} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
