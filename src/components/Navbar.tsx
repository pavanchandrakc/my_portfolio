import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";

const navLinks = [
  { label: "Currently", href: "#currently" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (atBottom) {
        setActiveHref(navLinks[navLinks.length - 1].href);
        return;
      }

      if (window.scrollY < 260) {
        setActiveHref("");
        return;
      }

      let current = "";
      for (const link of navLinks) {
        const el = document.querySelector(link.href) as HTMLElement | null;
        if (el && el.offsetTop <= scrollPos) {
          current = link.href;
        }
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href === "#hero" ? "" : href);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex flex-col items-center px-4 pt-4">
        <nav
          aria-label="Primary"
          className={`flex w-full max-w-4xl items-center justify-between gap-4 rounded-full border border-[#f5f3ee]/10 bg-[#0d0d0d]/75 px-3 py-2.5 backdrop-blur-xl transition-shadow duration-300 ease-out sm:px-4 ${
            scrolled ? "shadow-[0_12px_40px_rgba(0,0,0,0.65)]" : ""
          }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNav("#hero")}
            className="flex items-center gap-2.5 pl-1 text-left transition-opacity hover:opacity-85 cursor-pointer"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#f5f3ee]/18 bg-[#050505] font-mono text-[11px] font-medium text-[#f5f3ee]">
              PK
            </span>
            <span className="text-sm font-medium tracking-tight text-[#f5f3ee]">
              Pavan Chandra
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNav(link.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full px-3 py-1.5 text-sm transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#f5f3ee]"
                      : "text-[#a8a39c] hover:text-[#f5f3ee]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#f5f3ee]/14 bg-[#f5f3ee]/[0.08]"
                    />
                  )}
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right CTA */}
          <div className="hidden items-center gap-2 md:flex">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-[#050505] transition-opacity hover:opacity-90"
            >
              Resume
              <ArrowUpRight size={13} />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f3ee]/12 text-[#f5f3ee] md:hidden cursor-pointer"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-30 bg-[#050505]/80 backdrop-blur-md md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-20 rounded-2xl border border-[#f5f3ee]/12 bg-[#0d0d0d] p-4 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <button
                      key={link.href}
                      type="button"
                      onClick={() => handleNav(link.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={`rounded-xl px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#f5f3ee]/[0.08] font-medium text-[#f5f3ee]"
                          : "text-[#a8a39c] hover:bg-[#f5f3ee]/[0.06] hover:text-[#f5f3ee]"
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 border-t border-[#f5f3ee]/10 pt-3">
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-[#050505]"
                >
                  Resume
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
