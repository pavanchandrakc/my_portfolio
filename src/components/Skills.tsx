import { skills, skillCategories } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:min-h-[calc(100svh-8.125rem)] lg:flex-col lg:justify-center lg:py-8">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8DB9F0]">
          Skills
        </p>
        <h2 className="section-title mb-3">Tools I use</h2>
        <p className="mb-8 max-w-2xl text-sm leading-6 text-[#E9E8F8]/60 sm:text-base">
          A practical mix of AI, backend, and data tools from my work and projects.
        </p>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const categorySkills = skills.filter((skill) => skill.category === category);

            return (
              <section
                key={category}
                className={`rounded-2xl border border-white/10 bg-white/[0.03] p-5 ${
                  index === 0 ? "sm:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <h3 className="mb-3 text-sm font-semibold text-[#E9E8F8]">{category}</h3>
                <ul className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <li
                      key={skill.name}
                      className="rounded-lg border border-white/10 bg-[#080B14]/45 px-2.5 py-1.5 text-xs text-[#E9E8F8]/75"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </section>
  );
}
