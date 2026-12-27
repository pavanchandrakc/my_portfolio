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
          scrolled ? "py-3" : "py-5"
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" as const }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`mx-auto flex max-w-[1220px] items-center justify-between rounded-[28px] border transition-all duration-300 ${
              scrolled
                ? "border-[#dfe8f8] bg-[#edf3fa]/90 px-4 py-2.5 shadow-[0_12px_35px_rgba(148,163,184,0.18)]"
                : "border-[#dfe8f8] bg-[#edf3fa]/90 px-4 py-3 shadow-[0_12px_35px_rgba(148,163,184,0.16)]"
            }`}
          >
            <motion.button
              onClick={() => handleNav("#home")}
              className="flex items-center gap-3 group"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3d7ef6] via-[#4d6ef7] to-[#36c5f4] shadow-[0_8px_18px_rgba(59,130,246,0.28)]">
                <span className="font-mono text-[18px] font-black leading-none text-white">&lt;/&gt;</span>
              </div>
              <span className="font-display text-[1.1rem] font-bold tracking-tight text-[#111827]">
                Pavan Chandra
              </span>
            </motion.button>

            <nav className="hidden md:flex items-center gap-1 rounded-full bg-[#e7eef8] px-2 py-1.5">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => handleNav(link.href)}
                  className="px-4 py-2.5 rounded-full text-[0.95rem] font-medium text-slate-600 transition-all duration-200 hover:text-slate-900"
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
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dfe8f8] bg-[#f7f9fc] text-slate-700 shadow-sm transition-all duration-200 hover:bg-white hover:text-slate-900"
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
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#dfe8f8] bg-[#f7f9fc] text-slate-700 shadow-sm transition-all duration-200 hover:bg-white hover:text-slate-900"
                whileHover={{ scale: 1.06, rotate: 4 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <FaLinkedin size={18} />
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="ml-1 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3d7ef6] to-[#42b5f5] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(59,130,246,0.28)] transition-all duration-200 hover:brightness-[1.02]"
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
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-full border border-[#dfe8f8] bg-[#f7f9fc] text-slate-700 hover:text-slate-900"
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
        <div className="absolute inset-0 bg-slate-950/10 backdrop-blur-md" onClick={() => setMobileOpen(false)} />
        <motion.div
          className="absolute top-16 left-4 right-4 rounded-[26px] border border-[#dfe8f8] bg-[#edf3fa]/95 p-6 shadow-[0_12px_32px_rgba(148,163,184,0.2)]"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={mobileOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <nav className="flex flex-col gap-1 mb-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="px-4 py-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-white transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-3 pt-4 border-t border-[#dfe8f8]">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-700 hover:text-slate-900 border border-[#dfe8f8]">
              <FaGithub size={18} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-700 hover:text-slate-900 border border-[#dfe8f8]">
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
