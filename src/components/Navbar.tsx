import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  Code2,
  Cpu,
  FolderKanban,
  House,
  Mail,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";

const navLinks = [
  { label: "Home", icon: House, href: "#home" },
  { label: "Focus", icon: Cpu, href: "#doors" },
  { label: "About", icon: UserRound, href: "#about" },
  { label: "Skills", icon: Code2, href: "#skills" },
  { label: "Experience", icon: BriefcaseBusiness, href: "#experience" },
  { label: "Projects", icon: FolderKanban, href: "#projects" },
  { label: "Contact", icon: Mail, href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  useEffect(() => {
    let frame = 0;

    const updateActiveLink = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const marker = window.innerHeight * 0.7;
        const passedSections = navLinks
          .filter((link) => {
            const section = document.querySelector(link.href);
            return section && section.getBoundingClientRect().top <= marker;
          });
        const current = passedSections[passedSections.length - 1];
        setActiveLink(current?.href ?? "#home");
      });
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
    window.addEventListener("resize", updateActiveLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActiveLink);
      window.removeEventListener("resize", updateActiveLink);
    };
  }, []);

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
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div
            className={`mx-auto flex max-w-[1220px] items-center justify-between rounded-[24px] border border-white/15 bg-[#111827]/65 shadow-[0_12px_35px_rgba(4,6,14,0.4)] backdrop-blur-2xl transition-all duration-300 sm:rounded-[28px] ${
              scrolled
                ? "px-3.5 py-2 sm:px-4 sm:py-2.5"
                : "px-3.5 py-2.5 sm:px-4 sm:py-3"
            }`}
          >
            <motion.a
              href="#home"
              className="group flex shrink-0 items-center gap-3"
              whileHover={{ scale: 1.01 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#E9E8F8] to-[#8DB9F0] shadow-[0_8px_18px_rgba(141,185,240,0.28)]">
                <span className="font-mono text-[18px] font-black leading-none text-[#080B14]">&lt;/&gt;</span>
              </div>
              <span className="font-display text-[1.1rem] font-bold tracking-tight text-[#E9E8F8]">
                Pavan Chandra K C
              </span>
            </motion.a>

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-1 lg:flex"
            >
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    aria-current={activeLink === link.href ? "location" : undefined}
                    className={`group relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-200 ${
                      activeLink === link.href
                        ? "bg-[#8DB9F0]/15 text-[#A9CCF7]"
                        : "text-[#E9E8F8]/75 hover:bg-white/10 hover:text-white"
                    }`}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span className="pointer-events-none absolute left-1/2 top-[calc(100%+0.65rem)] -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg border border-white/15 bg-[#101827]/90 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-xl backdrop-blur-xl transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                      {link.label}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <motion.a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E8F8]/14 bg-[#E9E8F8]/5 text-[#E9E8F8]/80 shadow-sm transition-all duration-200 hover:border-[#8DB9F0]/60 hover:bg-[#E9E8F8]/10 hover:text-[#E9E8F8]"
                aria-label="GitHub"
                title="GitHub"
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
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E9E8F8]/14 bg-[#E9E8F8]/5 text-[#E9E8F8]/80 shadow-sm transition-all duration-200 hover:border-[#8DB9F0]/60 hover:bg-[#E9E8F8]/10 hover:text-[#E9E8F8]"
                aria-label="LinkedIn"
                title="LinkedIn"
                whileHover={{ scale: 1.06, rotate: 4 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <FaLinkedin size={18} />
              </motion.a>
              <motion.a
                href={`mailto:${personalInfo.email}`}
                className="ml-1 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-[#E9E8F8] to-[#8DB9F0] text-sm font-semibold text-[#080B14] shadow-[0_12px_28px_rgba(141,185,240,0.28)] transition-all duration-200 hover:brightness-[1.05]"
                aria-label="Hire me"
                title="Hire me"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail size={17} />
              </motion.a>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white/80 hover:text-white lg:hidden"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <motion.div
        className="fixed inset-0 z-40 lg:hidden"
        initial={false}
        animate={mobileOpen ? { opacity: 1 } : { opacity: 0, pointerEvents: "none" }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={() => setMobileOpen(false)} />
        <motion.div
          className="absolute top-24 left-3 right-3 rounded-[24px] border border-[#E9E8F8]/14 bg-[#080B14]/95 p-5 shadow-[0_12px_32px_rgba(4,6,14,0.6)]"
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={mobileOpen ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <nav className="flex flex-col gap-1 mb-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={activeLink === link.href ? "location" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-xl text-left text-sm font-medium transition-all ${
                  activeLink === link.href
                    ? "bg-[#8DB9F0]/15 text-[#A9CCF7]"
                    : "text-[#E9E8F8]/80 hover:text-[#E9E8F8] hover:bg-[#E9E8F8]/10"
                }`}
              >
                {link.label}
              </a>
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
