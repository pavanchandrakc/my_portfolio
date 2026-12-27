import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2.5 sm:py-3" : "py-3.5 sm:py-5"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div
            className={`mx-auto flex max-w-[1220px] items-center justify-between rounded-[24px] sm:rounded-[28px] border backdrop-blur-xl transition-all duration-300 ${
              scrolled
                ? "border-white/12 bg-[#0B0B0C]/90 px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-[0_12px_35px_rgba(0,0,0,0.55)]"
                : "border-white/12 bg-[#0B0B0C]/82 px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-[0_12px_35px_rgba(0,0,0,0.45)]"
            }`}
          >
            <motion.button
              onClick={() => handleNav("#home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D5F861] to-[#C6F432] shadow-[0_8px_18px_rgba(198,244,50,0.28)]">
                <span className="font-mono text-[18px] font-black leading-none text-[#0B0B0C]">&lt;/&gt;</span>
              </div>
              <span className="font-display text-[1.1rem] font-bold tracking-tight text-white">
                Pavan Chandra
              </span>
            </motion.button>

            <nav className="hidden md:flex items-center gap-1 rounded-full bg-white/5 px-2 py-1.5 border border-white/10">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="px-4 py-2.5 rounded-full text-[0.95rem] font-medium text-white/75 transition-all duration-200 hover:text-white hover:bg-white/8"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 + 0.3 }}
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 shadow-sm transition-all duration-200 hover:border-[#C6F432]/60 hover:bg-white/10 hover:text-white"
                whileHover={{ scale: 1.06, rotate: -4 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <FaGithub size={18} />
              </motion.a>
              <motion.a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 shadow-sm transition-all duration-200 hover:border-[#C6F432]/60 hover:bg-white/10 hover:text-white"
                whileHover={{ scale: 1.06, rotate: 4 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <FaLinkedin size={18} />
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="ml-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D5F861] to-[#C6F432] px-5 py-3 text-sm font-semibold text-[#0B0B0C] shadow-[0_12px_28px_rgba(198,244,50,0.28)] transition-all duration-200 hover:brightness-[1.05]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail size={16} />
                Hire Me
              </motion.a>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 hover:text-white"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <motion.div
        className="fixed inset-0 z-40 md:hidden"
        initial={false}
        animate={mobileOpen ? { opacity: 1 } : { opacity: 0, pointerEvents: "none" }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setMobileOpen(false)} />
        <motion.div
          className="absolute top-24 left-3 right-3 rounded-[24px] border border-white/12 bg-[#0B0B0C]/95 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.6)]"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={mobileOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <nav className="flex flex-col gap-1 mb-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="px-4 py-3 rounded-xl text-left text-sm font-medium text-white/75 hover:text-white hover:bg-white/10 transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3 pt-4 border-t border-white/10">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white/80 hover:text-white border border-white/12">
              <FaGithub size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-white/80 hover:text-white border border-white/12">
              <FaLinkedin size={18} />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="btn-primary !py-2.5 !px-4 text-sm ml-auto">
              <Mail size={14} />
              Hire Me
            </a>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
