import { Brain, Code2, Database, MapPin } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const highlights = [
  { icon: Brain, label: "LLM applications" },
  { icon: Code2, label: "Python and APIs" },
  { icon: Database, label: "PostgreSQL and AWS" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:min-h-[calc(100svh-8.125rem)] lg:flex-col lg:justify-center lg:py-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8DB9F0]">
          About
        </p>
        <h2 className="section-title mb-8">A little about me</h2>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7 lg:col-span-7">
            <p className="max-w-2xl text-base leading-7 text-[#E9E8F8]/80 sm:text-lg">
              {personalInfo.bio}
            </p>
            <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-sm text-[#E9E8F8]/60">
              <MapPin size={15} className="text-[#8DB9F0]" />
              {personalInfo.location}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 lg:col-span-5">
              <p className="mb-3 text-xs uppercase tracking-wider text-[#E9E8F8]/50">
                Work I enjoy
              </p>
              <ul className="space-y-2.5">
                {highlights.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-sm text-[#E9E8F8]/80">
                    <Icon size={16} className="text-[#8DB9F0]" />
                    {label}
                  </li>
                ))}
              </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
