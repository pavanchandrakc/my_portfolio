import { ArrowUp } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-[#f5f3ee]/[0.08] px-6 py-10 md:px-10 md:py-12 lg:px-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-medium text-[#f5f3ee]">
            {personalInfo.name}
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="mt-1 inline-block font-mono text-xs text-[#a8a39c] transition-colors hover:text-[#f5f3ee]"
          >
            {personalInfo.email}
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#a8a39c]">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f3ee]"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f3ee]"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f5f3ee]"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f3ee]/12 text-[#a8a39c] transition-colors hover:border-[#f5f3ee]/30 hover:text-[#f5f3ee] cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
