import { Mail, Code2, ArrowUp, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const socials = [
  { icon: FaGithub, href: personalInfo.github, label: "GitHub" },
  { icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-border/40 pt-12 pb-8 px-4">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E9E8F8] to-[#8DB9F0] flex items-center justify-center">
                <Code2 size={18} className="text-[#080B14]" />
              </div>
              <span className="font-display font-bold text-lg gradient-text">Pavan Chandra</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              A collection of work in AI/ML and backend development. Thanks for stopping by.
            </p>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold mb-4 text-foreground">Connect</h4>
            <div className="flex flex-wrap items-center gap-5 mb-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
            <Button variant="outline" size="sm" asChild>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={13} />
                View Resume
              </a>
            </Button>
          </div>
        </div>

        <Separator />
        {/* Bottom Row */}
        <div className="flex items-center justify-between gap-4 pt-8">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Pavan Chandra K C
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-lg border border-border/60 px-3 py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <ArrowUp size={16} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
