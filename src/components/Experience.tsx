import { education, experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:min-h-[calc(100svh-8.125rem)] lg:flex-col lg:justify-center lg:py-7">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8DB9F0]">
          Experience
        </p>
        <h2 className="section-title mb-8">Where I’ve worked</h2>

        <div className="grid gap-3 lg:grid-cols-2">
          {experience.map((role) => (
            <article
              key={`${role.company}-${role.role}`}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6"
            >
              <p className="text-xs text-[#8DB9F0]">{role.duration}</p>
              <h3 className="mt-2 text-lg font-semibold text-[#E9E8F8]">{role.role}</h3>
              <p className="mt-1 text-sm text-[#E9E8F8]/60">
                {role.company} · {role.location}
              </p>
              <ul className="mt-4 space-y-2">
                {role.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-5 text-[#E9E8F8]/70"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8DB9F0]" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 border-t border-white/10 pt-5">
          <h3 className="mb-3 text-sm font-semibold text-[#E9E8F8]">Education</h3>
          <div>
            {education.map((item) => (
              <div
                key={item.degree}
                className="flex flex-col gap-1 border-t border-white/10 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div>
                  <p className="text-sm font-medium text-[#E9E8F8]">{item.degree}</p>
                  <p className="text-xs leading-5 text-[#E9E8F8]/55">
                    {item.institution} · {item.duration}
                  </p>
                </div>
                <p className="text-xs text-[#8DB9F0]">{item.score}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
