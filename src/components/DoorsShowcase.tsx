import { ArrowUpRight, Brain, Database, FolderGit2, Server } from "lucide-react";

const focusAreas = [
  {
    title: "AI and LLM applications",
    icon: Brain,
    summary:
      "I work with LLM agents, prompt design, and MCP integrations, including an HR leave-management server.",
    tools: "Python · FastAPI · MCP",
    href: "#projects",
    highlights: [
      { label: "At work", text: "Python/FastAPI agents and evaluation" },
      { label: "Personal build", text: "Leave-management MCP server" },
    ],
  },
  {
    title: "Backend development",
    icon: Server,
    summary:
      "APIs, service logic, and the debugging work that keeps applications reliable.",
    tools: "FastAPI · Node.js · PostgreSQL",
    href: "#experience",
    highlights: [],
  },
  {
    title: "Data and cloud",
    icon: Database,
    summary:
      "Relational data, file exchange, and access management for connected services.",
    tools: "PostgreSQL · AWS S3 · IAM",
    href: "#skills",
    highlights: [],
  },
  {
    title: "Personal projects",
    icon: FolderGit2,
    summary:
      "A leave-management MCP server, an audio ML project, and a weather prediction app.",
    tools: "Selected work",
    href: "#projects",
    highlights: [],
  },
];

export default function DoorsShowcase() {
  return (
    <section id="doors" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:min-h-[calc(100svh-8.125rem)] lg:flex-col lg:justify-center lg:py-6">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#8DB9F0]">
          Focus
        </p>
        <h2 className="section-title mb-2">What I work on</h2>
        <p className="mb-8 max-w-2xl text-sm leading-6 text-[#E9E8F8]/60 sm:text-base lg:mb-4">
          A quick overview of the areas behind my work and projects.
        </p>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-2">
          {focusAreas.map(({ title, icon: Icon, summary, tools, href, highlights }) => (
            <a
              key={title}
              href={href}
              className="group flex min-h-40 flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#8DB9F0]/35 hover:bg-white/[0.05] lg:min-h-0 lg:p-4"
            >
              <div className="mb-5 flex items-center justify-between lg:mb-3">
                <Icon size={20} className="text-[#8DB9F0]" />
                <ArrowUpRight
                  size={16}
                  className="text-[#E9E8F8]/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#8DB9F0]"
                />
              </div>
              <h3 className="text-base font-semibold text-[#E9E8F8]">{title}</h3>
              <p className="mt-2 text-sm leading-5 text-[#E9E8F8]/60">{summary}</p>
              {highlights && (
                <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:mt-3">
                  {highlights.map((highlight) => (
                    <div
                      key={highlight.label}
                      className="rounded-xl border border-white/10 bg-[#080B14]/35 p-3 lg:p-2"
                    >
                      <p className="text-[11px] text-[#8DB9F0]">{highlight.label}</p>
                      <p className="mt-1 text-xs leading-5 text-[#E9E8F8]/65">
                        {highlight.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
              <p className="mt-auto pt-5 text-xs text-[#8DB9F0]/80 lg:pt-3">{tools}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
