import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Check, Copy, FileText, Mail, Search, Sparkles, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo, projects } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const navItems = [
  { label: "Home", section: "#home", hint: "Overview & metrics" },
  { label: "About", section: "#about", hint: "Background & focus" },
  { label: "Skills", section: "#skills", hint: "Interactive system stack" },
  { label: "Experience", section: "#experience", hint: "Eli Lilly, Techcanopy & Education" },
  { label: "Projects", section: "#projects", hint: "MCP Server, Soundscape AI, Weather" },
  { label: "Contact", section: "#contact", hint: "Email, GitHub, LinkedIn" },
];

export default function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const q = query.trim().toLowerCase();
  const filteredNav = navItems.filter(
    (item) =>
      item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
  );
  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
  );

  const jump = (href: string) => {
    onOpenChange(false);
    setQuery("");
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-[#04060D]/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-[15%] z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 rounded-3xl border border-[#E9E8F8]/18 bg-[#080B14] shadow-[0_24px_80px_rgba(4,6,14,0.85)] overflow-hidden focus:outline-none">
          <Dialog.Title className="sr-only">Quick Command Palette</Dialog.Title>
          <Dialog.Description className="sr-only">
            Navigate sections, inspect projects, or run quick actions.
          </Dialog.Description>

          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <Search size={16} className="text-[#8DB9F0] flex-shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to section, project, or action..."
              className="w-full bg-transparent text-sm text-white placeholder:text-white/40 focus:outline-none"
              autoFocus
            />
            <Dialog.Close asChild>
              <button
                type="button"
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 cursor-pointer"
                aria-label="Close command palette"
              >
                <X size={15} />
              </button>
            </Dialog.Close>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
            {/* Sections */}
            {filteredNav.length > 0 && (
              <div>
                <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-white/45">
                  Sections
                </div>
                <div className="space-y-1">
                  {filteredNav.map((item) => (
                    <button
                      key={item.section}
                      type="button"
                      onClick={() => jump(item.section)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left hover:bg-[#8DB9F0]/14 transition-colors cursor-pointer group"
                    >
                      <div>
                        <div className="text-sm font-medium text-[#E9E8F8] group-hover:text-[#8DB9F0]">
                          {item.label}
                        </div>
                        <div className="text-xs text-[#E9E8F8]/55">{item.hint}</div>
                      </div>
                      <ArrowRight size={14} className="text-[#E9E8F8]/35 group-hover:text-[#8DB9F0]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Projects */}
            {filteredProjects.length > 0 && (
              <div>
                <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-white/45">
                  Projects
                </div>
                <div className="space-y-1">
                  {filteredProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => jump("#projects")}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left hover:bg-[#8DB9F0]/14 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Sparkles size={13} className="text-[#8DB9F0] flex-shrink-0" />
                        <span className="text-sm font-medium text-[#E9E8F8] truncate group-hover:text-[#8DB9F0]">
                          {proj.title}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-white/45 ml-2 flex-shrink-0">
                        {proj.category}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-white/45">
                Quick Actions
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] text-xs font-medium text-[#E9E8F8] hover:border-[#8DB9F0]/55 cursor-pointer"
                >
                  {copied ? <Check size={14} className="text-[#8DB9F0]" /> : <Copy size={14} className="text-[#8DB9F0]" />}
                  {copied ? "Copied Email!" : "Copy Email"}
                </button>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] text-xs font-medium text-[#E9E8F8] hover:border-[#8DB9F0]/55"
                >
                  <FileText size={14} className="text-[#8DB9F0]" />
                  Open Resume
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] text-xs font-medium text-[#E9E8F8] hover:border-[#8DB9F0]/55"
                >
                  <FaGithub size={14} />
                  GitHub
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] text-xs font-medium text-[#E9E8F8] hover:border-[#8DB9F0]/55"
                >
                  <Mail size={14} className="text-[#8DB9F0]" />
                  Email Me
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="col-span-2 flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E9E8F8]/12 bg-[#E9E8F8]/[0.03] text-xs font-medium text-[#E9E8F8] hover:border-[#8DB9F0]/55"
                >
                  <FaLinkedin size={14} className="text-[#8DB9F0]" />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
