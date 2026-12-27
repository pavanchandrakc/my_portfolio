import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { personalInfo, projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:min-h-[calc(100svh-8.125rem)] lg:flex-col lg:justify-center lg:py-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8DB9F0]">
          Projects
        </p>
        <h2 className="section-title mb-3">Selected work</h2>
        <p className="mb-8 max-w-2xl text-sm leading-6 text-[#E9E8F8]/60 sm:text-base">
          A few things I’ve built while exploring machine learning and backend development.
        </p>

        <div className="grid gap-3 lg:grid-cols-3">
          {projects.map((project) => {
            const hasProjectRepo =
              project.github && project.github !== personalInfo.github;

            return (
              <article
                key={project.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <p className="text-xs text-[#8DB9F0]">{project.category}</p>
                <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#E9E8F8]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-5 text-[#E9E8F8]/65">
                  {project.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-white/10 px-2 py-1 text-[11px] text-[#E9E8F8]/55"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {hasProjectRepo && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-[#8DB9F0] hover:text-[#E9E8F8]"
                  >
                    <FaGithub size={15} />
                    Source code
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
